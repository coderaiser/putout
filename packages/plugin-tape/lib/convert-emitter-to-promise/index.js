import {
    generate,
    operator,
    template,
    types,
} from 'putout';

const {entries} = Object;

const {
    compare,
    getTemplateValues,
    compareAny,
} = operator;

const {
    isProgram,
    isAwaitExpression,
} = types;

const ON_ANY = `__e.on(__o, (__r) => __body)`;
const ON_ANY_NO_RESULT = `__e.on(__o, () => __body)`;
const ON_END = `__e.on('end', () => __body)`;
const ON_ERROR = `__e.on('error', (__r) => __body)`;
const once = template(`const [%%result%%] = await once(%%emitter%%, %%event%%)`);
const onceEnd = template(`await once(%%emitter%%, 'end')`);
const onceError = template(`const [%%error%%] = await once(%%emitter%%, 'error')`);
const onceAnyNoResult = template(`await once(%%emitter%%, %%event%%)`);

export const report = () => '"await once" should be used';

export const match = () => ({
    'test(__a, (__args) => __body)': doMatch,
    'test(__a, async (__args) => __body)': doMatch,
});

export const replace = () => ({
    'test(__a, (__args) => __body)': doReplace,
    'test(__a, async (__args) => __body)': doReplace,
});

const SKIP_KEYS = new Set([
    'loc',
    'start',
    'end',
    'range',
    'leadingComments',
    'trailingComments',
    'innerComments',
]);

function hasAwaitExpression(node) {
    if (!node || typeof node !== 'object')
        return false;
    
    if (Array.isArray(node))
        return node.some(hasAwaitExpression);
    
    if (isAwaitExpression(node))
        return true;
    
    if (!node.type)
        return false;
    
    for (const key of Object.keys(node)) {
        if (SKIP_KEYS.has(key))
            continue;
        
        if (hasAwaitExpression(node[key]))
            return true;
    }
    
    return false;
}

const hasLaterAwait = (body, i) => body
    .slice(i + 1)
    .some(hasAwaitExpression);

function doMatch({__body}) {
    const {body} = __body;
    
    for (const [i, codeLine] of body.entries()) {
        const {
            expression = codeLine,
        } = codeLine;
        
        if (!compareAny(expression, [ON_END, ON_ANY, ON_ANY_NO_RESULT]))
            continue;
        
        if (hasLaterAwait(body, i))
            continue;
        
        return true;
    }
    
    return false;
}

const GET_NODES = {
    [ON_ERROR]: getErrorNodes,
    [ON_END]: getEndNodes,
    [ON_ANY]: getAnyNodes,
    [ON_ANY_NO_RESULT]: getAnyNoResultNodes,
};

function parseGetNode(expression) {
    for (const [template, fn] of entries(GET_NODES)) {
        if (compare(expression, template))
            return fn;
    }
    
    return null;
}

function doReplace({__a}, path) {
    const arg = path.get('arguments.1').node;
    const originalBody = arg.body.body;
    let bodyModified = false;
    
    arg.body.body = originalBody.flatMap((current, i) => {
        const {
            expression = current,
        } = current;
        
        if (hasLaterAwait(originalBody, i))
            return [current];
        
        const getNodes = parseGetNode(expression);
        
        if (!getNodes)
            return [current];
        
        bodyModified = true;
        
        return getNodes(expression);
    });
    
    if (bodyModified) {
        declareOnce(path);
        arg.async = true;
    }
    
    const {code} = generate(arg.body);
    
    return `test('${__a.value}', async (t) => ${code})`;
}

function getEndNodes(expression) {
    const {__e, __body} = getTemplateValues(expression, ON_END);
    
    const nodes = [
        onceEnd({
            emitter: __e,
        }),
        ...__body.body,
    ];
    
    return nodes;
}

function getErrorNodes(expression) {
    const {
        __e,
        __r,
        __body,
    } = getTemplateValues(expression, ON_ERROR);
    
    const nodes = [
        onceError({
            emitter: __e,
            error: __r,
        }),
        ...__body.body,
    ];
    
    return nodes;
}

function getAnyNodes(expression) {
    const {
        __e,
        __o,
        __r,
        __body,
    } = getTemplateValues(expression, ON_ANY);
    
    const nodes = [
        once({
            emitter: __e,
            event: __o,
            result: __r,
        }),
        ...__body.body,
    ];
    
    return nodes;
}

function getAnyNoResultNodes(expression) {
    const {
        __e,
        __o,
        __body,
    } = getTemplateValues(expression, ON_ANY_NO_RESULT);
    
    const nodes = [
        onceAnyNoResult({
            emitter: __e,
            event: __o,
        }),
        ...__body.body,
    ];
    
    return nodes;
}

const declareOnce = (path) => {
    if (path.scope.bindings.once)
        return;
    
    const {node} = path.findParent(isProgram);
    const {body} = node;
    
    body.unshift(template.ast(`const {once} = require('events')`));
};

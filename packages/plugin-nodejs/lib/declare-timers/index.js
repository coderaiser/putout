import {
    operator,
    template,
    types,
} from 'putout';

const {
    insertBefore,
    getPathAfterImports,
    createTypeChecker,
} = operator;

const {isFunction} = types;

export const report = (path) => `Declare '${getCall(path).node.callee.name}', it referenced but not defined`;

export const match = () => ({
    '__a(__args)': (vars, path) => isDeclarable(path, isCallbacks) && isCallbacks(path),
    'await __a(__args)': checkPromise,
    'for await (__a of __b(__args)) __c': checkPromise,
});

export const replace = () => ({
    '__a(__args)': (vars, path) => {
        addImport(path, 'node:timers');
        return path;
    },
    'await __a(__args)': (vars, path) => {
        addImport(getCall(path), 'node:timers/promises');
        return path;
    },
    'for await (__a of __b(__args)) __c': (vars, path) => {
        addImport(getCall(path), 'node:timers/promises');
        return path;
    },
});

const NAMES = [
    'setTimeout',
    'setInterval',
    'setImmediate',
];

const isTimerName = (a) => NAMES.includes(a);

const isTimerCall = createTypeChecker([
    ['-: node.callee -> !Identifier'],
    ['+: node.callee.name ->', isTimerName],
]);

const isAwaited = createTypeChecker([
    ['+: parentPath -> AwaitExpression'],
    ['-: parentPath -> !ForOfStatement'],
    ['+: parentPath.node.await', '!=', false],
]);

const getCall = (path) => {
    if (path.isAwaitExpression())
        return path.get('argument');
    
    if (path.isForOfStatement())
        return path.get('right');
    
    return path;
};

const hasOtherKind = (callPath, isKind) => {
    const {name} = callPath.node.callee;
    const programPath = callPath.scope.getProgramParent().path;
    let result = false;
    
    programPath.traverse({
        ReferencedIdentifier(path) {
            if (path.node.name !== name || path.scope.hasBinding(name))
                return;
            
            const {parentPath} = path;
            
            if (parentPath.isCallExpression({callee: path.node}) && isKind(parentPath))
                return;
            
            result = true;
            path.stop();
        },
    });
    
    return result;
};

const isDeclarable = (callPath, isKind) => {
    if (!isTimerCall(callPath))
        return false;
    
    const {name} = callPath.node.callee;
    
    if (callPath.scope.hasBinding(name))
        return false;
    
    return !hasOtherKind(callPath, isKind);
};

const addImport = (callPath, source) => {
    const {name} = callPath.node.callee;
    const programPath = callPath.scope.getProgramParent().path;
    const node = template.ast.fresh(`import {${name}} from '${source}'`);
    
    insertBefore(getPathAfterImports(programPath.get('body')), node);
    programPath.scope.crawl();
};

const hasCallback = createTypeChecker([
    ['+: node.arguments.0 ->', isFunction],
]);

const isCallbacks = createTypeChecker([
    ['-', isAwaited],
    ['+', hasCallback],
]);

const checkPromise = (vars, path) => isDeclarable(getCall(path), isAwaited);

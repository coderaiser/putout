import {operator, types} from 'putout';

const {
    createTypeChecker,
    replaceWith,
} = operator;

const {
    arrayExpression,
    callExpression,
    identifier,
    stringLiteral,
} = types;

const PSEUDO_ELEMENTS = {
    'v-deep': 'deep',
    'v-slotted': 'slotted',
    'v-global': 'global',
};

const DEEP_COMBINATORS = [
    '>>>',
    '/deep/',
];

const call = (name, args) => callExpression(identifier(name), args);
const isCombinator = (node, values) => node?.callee.name === 'combinator' && values.includes(node.arguments[0].value);
const isSpace = (node) => isCombinator(node, [' ']);
const isDeepCombinator = (node) => isCombinator(node, DEEP_COMBINATORS);

const isDeepElement = createTypeChecker([
    ['-: callee.name', '!=', 'pseudoElementSelector'],
    ['+: arguments.0.value', '=', 'v-deep'],
]);

const isDeep = createTypeChecker([
    ['+', isDeepCombinator],
    ['+', isDeepElement],
]);

export const report = ({from, to}) => `Use ":${to}()" instead of "${from}"`;

export const traverse = ({push}) => ({
    'pseudoElementSelector(__args)': (path) => {
        const [{value}, argument] = path.node.arguments;
        const to = PSEUDO_ELEMENTS[value];
        const from = `::${value}`;
        
        if (argument)
            return to && push({
                path,
                argument,
                from,
                to,
            });
        
        if (value === 'v-deep')
            pushDeep(push, {
                path,
                from,
            });
    },
    'combinator(__a)': (path) => {
        if (isDeepCombinator(path.node))
            pushDeep(push, {
                path,
                from: path.node.arguments[0].value,
            });
    },
});

function pushDeep(push, {path, from}) {
    const {elements} = path.parentPath.node;
    const index = elements.indexOf(path.node);
    const start = index + 1 + Number(isSpace(elements[index + 1]));
    const rest = elements.slice(start);
    
    if (!rest.length || elements.filter(isDeep).length > 1)
        return;
    
    push({
        path,
        rest,
        from,
        to: 'deep',
    });
}

export const fix = ({path, argument, rest, to}) => {
    const {elements} = path.parentPath.node;
    const inner = argument || call('selector', [
        arrayExpression(rest),
    ]);
    
    const pseudoClass = call('pseudoClassSelector', [
        stringLiteral(to),
        inner,
    ]);
    
    if (argument)
        return replaceWith(path, pseudoClass);
    
    const index = elements.indexOf(path.node);
    const previous = elements[index - 1];
    
    const space = previous && !isSpace(previous)
        ? [
            call('combinator', [
                stringLiteral(' '),
            ]),
        ]
        : [];
    
    elements.splice(index, Infinity, ...space, pseudoClass);
};

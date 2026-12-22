import {operator, types} from 'putout';

const {replaceWith} = operator;
const {
    arrayExpression,
    callExpression,
    identifier,
    stringLiteral,
} = types;

const call = (name, args) => callExpression(identifier(name), args);
const isSpace = (node) => node?.callee.name === 'combinator' && node.arguments[0].value === ' ';

export const report = () => `Use ":deep()" instead of "::v-deep"`;

export const traverse = ({push}) => ({
    'pseudoElementSelector(__args)': (path) => {
        const [name, argument] = path.node.arguments;
        
        if (name.value !== 'v-deep')
            return;
        
        const {elements} = path.parentPath.node;
        const index = elements.indexOf(path.node);
        const start = index + 1 + Number(isSpace(elements[index + 1]));
        const rest = elements.slice(start);
        
        if (argument || rest.length)
            push({
                path,
                argument,
                rest,
            });
    },
});

export const fix = ({path, argument, rest}) => {
    const {elements} = path.parentPath.node;
    
    const inner = argument || call('selector', [
        arrayExpression(rest),
    ]);
    
    if (!argument)
        elements.splice(elements.indexOf(path.node) + 1);
    
    replaceWith(path, call('pseudoClassSelector', [stringLiteral('deep'), inner]));
};

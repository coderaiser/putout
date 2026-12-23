import {operator, types} from 'putout';

const {
    createTypeChecker,
    replaceWith,
} = operator;

const {isLogicalExpression} = types;

export const report = () => `Avoid useless 'logical expression' in spread`;

export const fix = (path) => {
    replaceWith(path, path.node.left);
};

export const traverse = ({push}) => ({
    SpreadElement(path) {
        const argumentPath = path.get('argument');
        
        if (!isLogicalExpression(argumentPath))
            return;
        
        const {right} = argumentPath.node;
        
        if (!isEmptyObject(right))
            return;
        
        push(argumentPath);
    },
});

const isEmptyObject = createTypeChecker([
    '-: -> !ObjectExpression',
    '+: properties.length -> -',
]);

import {operator} from 'putout';

const {createTypeChecker} = operator;

export const report = () => `Use arguments instead of expression`;

export const include = () => [
    'Function',
];

export const fix = (path) => {
    const params = [];
    
    path.get('params.0').traverse({
        Identifier(path) {
            params.push(path.node);
        },
    });
    
    path.node.params = params;
};
export const filter = createTypeChecker([
    '+: node.params.0 -> BinaryExpression',
    '+: node.params.0 -> LogicalExpression',
    '+: node.params.0 -> CallExpression',
]);

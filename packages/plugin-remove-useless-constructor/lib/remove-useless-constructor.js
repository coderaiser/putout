import {operator} from 'putout';

const {
    remove,
    createTypeChecker,
} = operator;

export const report = () => `Avoid useless constructor`;

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'ClassMethod',
];
export const filter = createTypeChecker([
    ['-: node.key.name', '!=', 'constructor'],
    ['-: node.body.body.length', '>', 1],
    ['+: node.body.body.0.expression.callee -> Super'],
]);

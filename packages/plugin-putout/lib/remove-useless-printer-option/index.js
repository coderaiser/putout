import {operator} from 'putout';

const {
    remove,
    createTypeChecker,
} = operator;

export const report = () => `Avoid useless 'printer' option`;

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'ObjectProperty',
];
export const filter = createTypeChecker([
    ['-: node.value.value', '!=', 'putout'],
    ['-: parentPath.parentPath -> !CallExpression'],
    ['+: parentPath.parentPath.node.callee.name', '=', 'createTest'],
]);

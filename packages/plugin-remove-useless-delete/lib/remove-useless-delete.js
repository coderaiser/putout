import {operator} from 'putout';

const {
    remove,
    createTypeChecker,
} = operator;

export const report = () => `Avoid useless 'delete'`;

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'UnaryExpression',
];
export const filter = createTypeChecker([
    ['-: node.operator', '!=', 'delete'],
    ['-: node.argument -> MemberExpression'],
    ['+: node.argument -> !OptionalMemberExpression'],
]);

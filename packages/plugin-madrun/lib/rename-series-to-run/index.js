import {operator} from 'putout';

const {createTypeChecker} = operator;

export const report = () => `"run" should be called instead of "series"`;

export const include = () => [
    'CallExpression',
];
export const filter = createTypeChecker([
    ['-: node.callee -> !Identifier'],
    ['+: node.callee.name', '=', 'series'],
]);
export const fix = (path) => {
    path.node.callee.name = 'run';
};

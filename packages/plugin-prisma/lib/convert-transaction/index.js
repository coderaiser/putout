import {types, operator} from 'putout';
import {isClient} from '../client.js';

const {identifier, isFunction} = types;
const {createTypeChecker} = operator;

export const report = () => `Use 'transaction()' instead of '$transaction()'`;

export const include = () => [
    'CallExpression',
];

export const filter = createTypeChecker([
    ['-: node.callee.object -> !', isClient],
    ['-: node.callee.property.name', '!=', '$transaction'],
    ['-: node.arguments.length', '!=', 1],
    ['+: node.arguments.0', isFunction],
]);

export const fix = (path) => {
    path.node.callee.property = identifier('transaction');
};

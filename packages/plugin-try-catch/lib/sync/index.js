import {operator} from 'putout';
import {applyTryCatch} from '../apply-try-catch.js';

const {createTypeChecker} = operator;

export const report = () => `Use 'tryCatch()' instead of 'try..catch' block`;

export const fix = applyTryCatch('tryCatch');

export const include = () => [
    'TryStatement',
];

export const filter = createTypeChecker([
    ['-: node.finalizer -> +'],
    ['-: parentPath.scope.bindings.error.path.node.init -> +'],
    ['-: node.block.body.length', '!=', 1],
    ['-: node.block.body.0.expression -> !CallExpression'],
    ['+: node.block.body.0.expression.callee -> !MemberExpression'],
]);

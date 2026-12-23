import {operator} from 'putout';
import {applyTryCatch} from '../apply-try-catch.js';

const {createTypeChecker} = operator;

export const report = () => `Use 'await tryToCatch()' instead of 'await' in 'try-catch' block`;

export const fix = applyTryCatch('tryToCatch');

export const include = () => [
    'TryStatement',
];

export const filter = createTypeChecker([
    '-: parentPath.scope.bindings.error -> +',
    '-: node.block.body.length -> -',
    '+: node.block.body.0.expression -> AwaitExpression',
]);

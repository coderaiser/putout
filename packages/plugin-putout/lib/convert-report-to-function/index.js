import {operator} from 'putout';

const {createTypeChecker} = operator;

const check = createTypeChecker([
    '+: __a -> StringLiteral',
    '+: __a -> TemplateLiteral',
]);

export const report = () => `Typeof 'report' should be a 'function'`;

export const match = () => ({
    'module.exports.report = __a': check,
    'export const report = __a': check,
});

export const replace = () => ({
    'module.exports.report = __a': 'module.exports.report = () => __a',
    'export const report = __a': 'export const report = () => __a',
});

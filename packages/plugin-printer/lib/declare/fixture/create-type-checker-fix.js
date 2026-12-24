import {createTypeChecker} from '#type-checker';

export const isArray = createTypeChecker([
    '+: -> ArrayExpression',
]);

import {createTypeChecker} from '@putout/type-checker';

export const isArray = createTypeChecker([
    '+: -> ArrayExpression',
]);

export const isSiblingIsArray = createTypeChecker([
    ['-', isArrayWrapper],
    ['+', callWithNext(isArrayExpression)],
    ['+', callWithPrev(isArrayExpression)],
]);

const isForOfOrStatement = createTypeChecker([
    ['+', isForOfStatement],
    ['+', isStatement],
    ['+', isExpression],
]);

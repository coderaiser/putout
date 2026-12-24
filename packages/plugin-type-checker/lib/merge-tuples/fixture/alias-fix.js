const isForOfOrStatement = createTypeChecker([
    ['+: ForOfStatement'],
    ['+', isStatement],
    ['+', isExpression],
]);

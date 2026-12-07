const isFirstNotString = createTypeChecker([
    [isA, '=', 0],
    ['+ -> +'],
]);

const isSecondNotString = createTypeChecker([
    ['-: a', isFn, 0],
    ['+ -> +'],
]);

const isSuccess = createTypeChecker([
    ['+: a', '=', 0],
    ['+ -> +'],
]);

const isUnknownOperator = createTypeChecker([
    ['-: a', 'unknown', 0],
    ['+ -> +'],
]);

const isSupportedReference = createTypeChecker([
    ['-: parent -> !BinaryExpression'],
    ['-: parent.operator -> !', isPlusOrMinus],
    ['+: -> +'],
]);

const isNotPlusOrMinus = createTypeChecker([
    ['-: parent -> !BinaryExpression'],
    ['-: parent.operator ->', isPlusOrMinus],
    ['+: -> +'],
]);

const isSingleChain = createTypeChecker([
    ['-: node.expressions.length', '!=', 1],
    ['-', ({node}) => !isChainExpression(node.expressions[0])],
    ['+: -> +'],
]);

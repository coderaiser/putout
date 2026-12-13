const isSingleChain = createTypeChecker([
    ['+', ({node}) => isChainExpression(node.expressions[0])],
]);

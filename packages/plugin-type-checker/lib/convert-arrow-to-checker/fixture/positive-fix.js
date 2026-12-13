const isSingleChain = createTypeChecker([
    ['+: node.expressions.0', isChainExpression],
]);

const isSingleChain = createTypeChecker([
    ['-: node.expressions.length', '!=', 1],
    ['+: node.expressions.0 ->', isChainExpression],
]);

const isTable = createTypeChecker([
    ['-: -> !CallExpression'],
    ['+: node.callee', isTableImport],
]);

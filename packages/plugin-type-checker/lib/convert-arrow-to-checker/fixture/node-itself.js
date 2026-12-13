const isReady = createTypeChecker([
    ['+', ({node}) => isCall(node)],
]);

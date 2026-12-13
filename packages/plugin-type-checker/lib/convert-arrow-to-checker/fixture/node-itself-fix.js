const isReady = createTypeChecker([
    ['+: node', isCall],
]);

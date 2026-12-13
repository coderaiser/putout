const isReady = createTypeChecker([
    ['+', isCall],
    ['-: -> !', isMember],
]);

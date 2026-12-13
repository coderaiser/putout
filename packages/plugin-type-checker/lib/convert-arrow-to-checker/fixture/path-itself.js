const isReady = createTypeChecker([
    ['+', (path) => isCall(path)],
    ['-', (path) => !isMember(path)],
]);

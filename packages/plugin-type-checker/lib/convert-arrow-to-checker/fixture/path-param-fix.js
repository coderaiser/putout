const isBody = createTypeChecker([
    ['-: node.body.body.0.expression -> !', isEmpty],
    ['+: parentPath', isReady],
]);

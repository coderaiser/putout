const isReady = createTypeChecker([
    ['+', ({parentPath, node: current}) => isCall(current.body)],
    ['-', ({parentPath}) => !isMember(parentPath.node.object)],
]);

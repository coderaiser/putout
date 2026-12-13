const isReady = createTypeChecker([
    ['+: node.body', isCall],
    ['-: parentPath.node.object -> !', isMember],
]);

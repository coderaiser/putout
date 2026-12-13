const isBody = createTypeChecker([
    ['-', (path) => !isEmpty(path.node.body.body[0].expression)],
    ['+', (path) => isReady(path.parentPath)],
]);

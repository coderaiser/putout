const isEmptyBlock = createTypeChecker([
    ['-: node.body.length', '!=', 0],
    ['-: length', '!=', 0],
    ['+', isBlock],
]);

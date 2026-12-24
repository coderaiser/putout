const isEmptyBlock = createTypeChecker([
    ['-: node.body.length -> +'],
    ['-: length -> +'],
    ['+', isBlock],
]);

const isStub = createTypeChecker([
    ['-: node.value', '!=', 0],
    ['-: node.body.length', '!=', 1],
    ['-: node.body.length', '=', 0],
    ['-: node.minlength', '!=', 0],
    ['-: node.body.length', MIN, 0],
    ['+: -> +'],
]);

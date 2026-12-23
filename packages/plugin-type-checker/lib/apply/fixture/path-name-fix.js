const isIndexWithThis = createTypeChecker([
    ['-: length', '<', 3],
    ['-: 0 -> !Identifier'],
    ['+: 0.node.name', '=', 'this'],
]);

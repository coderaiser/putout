export const isOneImport = createTypeChecker([
    ['-: parentPath -> !ImportDeclaration'],
    ['+: parentPath.node.specifiers.length', '=', 1],
]);

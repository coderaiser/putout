const isFoo = createTypeChecker([
    ['+: parentPath -> ExportDefaultDeclaration'],
    ['-: parentPath -> !CallExpression'],
    ['+: parentPath.node.callee.name', '=', 'defineComponent'],
]);

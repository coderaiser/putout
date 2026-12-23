const isIIFE = createTypeChecker([
    ['-: node.argument -> !CallExpression'],
    ['+: node.argument.callee ->', isFunction],
]);

const isInsideForOf = createTypeChecker([
    '+: -> ForOfStatement',
    '+: __putout_for_of_reduce -> +',
]);

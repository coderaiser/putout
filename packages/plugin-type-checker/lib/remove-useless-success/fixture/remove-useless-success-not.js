const isSupportedCall = createTypeChecker([
    '-: node.callee -> !MemberExpression',
    '-: node.arguments.0 -> !ArrowFunctionExpression',
    '-: node.arguments.0.body -> BlockStatement',
    '+: -> +',
]);

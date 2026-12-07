const isSupportedBinding = createTypeChecker([
    ['-: constantViolations.length', '>', 0],
    ['-: referencePaths.length', '=', 0],
    ['+: -> +'],
]);

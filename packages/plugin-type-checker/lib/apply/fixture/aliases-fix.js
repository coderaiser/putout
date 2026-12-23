export const filter = createTypeChecker([
    ['-: node.value.value', '!=', 'putout'],
    ['-: node.name.object.name', '!=', 'React'],
    ['-: node.body.0.callee -> !Super'],
    ['-: node.name -> !Identifier'],
    ['+: node.name.name', '=', 'createTest'],
]);

const isInsideBlock = createTypeChecker([
    '+: parentPath -> Program',
    '+: parentPath -> BlockStatement',
]);

export const isGuarded = createTypeChecker([
    ['-: node.init.value -> +'],
    ['-: node.key -> !Identifier'],
    ['-: node.key.name', '!=', 'type'],
    ['+: node.callee.object -> !CallExpression'],
]);

export const isExpression = createTypeChecker([
    '-: node.params.length -> -',
    '+: node.params.0 -> BinaryExpression',
    '+: node.params.0.async -> +',
    '+: node.params.0 -> CallExpression',
]);

export const isAliased = createTypeChecker([
    ['-: node.value -> -'],
    ['-: node.value -> !Identifier'],
    ['+: node.value.name', '=', 'a'],
]);

export function isTypeName(path) {
    return isIdentifier(path, {
        name: 'a',
    }) || path.isReferenced === true;
}

export const isNeither = createTypeChecker([
    '-: node.a -> -',
    '-: node.b -> -',
    '+: -> +',
]);

export const isNone = createTypeChecker([
    '-: node.skip -> +',
    '-: node.a -> +',
    '+: node.b -> -',
]);

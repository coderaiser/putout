const {isIdentifier, isFunction} = types;

export const isFoo = createTypeChecker([
    ['-: node.id -> !Identifier'],
    ['-: -> !', isFunction],
    ['+: -> +'],
]);

export const isBar = createTypeChecker([
    ['+: node.elements.0 -> Identifier'],
    ['-: node.id -> Identifier'],
    ['-: node.kind', '!=', 'const'],
    ['+: node -> Identifier'],
    ['+: scope ->', isString],
    ['+: node.name ->', hasName],
]);

export const isBaz = createTypeChecker([
    ['-: node.type', '!=', 'a'],
    ['-: node.a -> +'],
    ['-', isString],
    ['+: parentPath -> Program'],
]);

export function isAny(a) {
    if (!a)
        return false;
    
    return Boolean.isTrue(a);
}

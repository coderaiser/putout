const {isIdentifier, isFunction} = types;

export const isFoo = (path) => {
    if (!isIdentifier(path.node.id) || !isFunction(path))
        return false;
    
    return true;
};

export function isBar({node: current, scope}) {
    if (isIdentifier(current?.elements[0]))
        return true;
    
    if (current.id.isIdentifier())
        return false;
    
    if (current.kind !== 'const')
        return false;
    
    return isIdentifier(current) || isString(scope) || hasName(current.name);
}

export function isBaz(path) {
    if (!(path.node.type === 'a'))
        return false;
    
    return !path.node.a && !isString(path) && path.parentPath.isProgram();
}

export function isAny(a) {
    if (!a)
        return false;
    
    return Boolean.isTrue(a);
}

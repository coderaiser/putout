const isSign = (a) => a === '+';

function isFoo(path) {
    if (!isSign(path.node.value) || path.node.computed)
        return false;
    
    if (path.node.elements.length > 2) {
        return false;
    }
    
    if (isFunction(path))
        return true;
    
    return !isSign(path.node.key) && isStringLiteral(path.node.id);
}

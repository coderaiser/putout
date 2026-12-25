const isMatch = createTypeChecker(['-: node.a -> +', '+: node.b -> -']);

function fix(path) {
    if (!isMatch(path))
        return;
    
    path.remove();
}

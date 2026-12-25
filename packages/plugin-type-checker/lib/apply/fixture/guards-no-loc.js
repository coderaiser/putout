function fix(path) {
    if (path.node.a)
        return;
    
    if (path.node.b)
        return;
    
    path.remove();
}

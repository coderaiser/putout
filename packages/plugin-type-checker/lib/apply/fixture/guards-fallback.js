export function traverseB(path) {
    if (path.node.a)
        return;
    
    if (!path.node.b || !path.node.c)
        return;
    
    path.remove();
}

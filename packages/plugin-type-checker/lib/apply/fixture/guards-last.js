const isA = (a) => a;

export const fix = (path) => {
    if (!isA(path.node))
        return;
    
    if (path.node.a)
        return;
    
    path.remove();
};

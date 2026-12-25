function single(path) {
    if (path.node.a)
        return;
    
    path.remove();
}

function value(path) {
    if (path.node.a)
        return 1;
    
    if (path.node.b)
        return 2;
}

function otherwise(path) {
    if (path.node.a)
        return;
    else
        path.remove();
    
    if (path.node.b)
        return;
}

function destructured({node}) {
    if (node.a)
        return;
    
    if (node.b)
        return;
}

function empty() {
    if (global.a)
        return;
}

const expression = (path) => path;

function commented(path) {
    // note
    if (path.node.a)
        return;
    
    if (path.node.b)
        return;
}

function both(path) {
    if (path.node.a && path.node.b)
        return;
    
    if (path.node.c)
        return;
}

function lastBoth(path) {
    if (path.node.a)
        return;
    
    if (path.node.b && path.node.c)
        return;
}

export const traverse = ({options}) => {
    const isLocal = (a) => a;
    
    return (path) => {
        if (isLocal(path.node))
            return;
        
        if (path.node.a)
            return;
    };
};

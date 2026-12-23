function isIIFE(path) {
    const argPath = path.get('argument');
    
    if (!argPath.isCallExpression())
        return false;
    
    const calleePath = argPath.get('callee');
    
    return calleePath.isFunction();
}

function isInsideForOf(path) {
    if (path.isForOfStatement())
        return true;
    
    return path.__putout_for_of_reduce;
}

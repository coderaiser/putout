const isFoo = ({parentPath}) => {
    if (parentPath.isExportDefaultDeclaration())
        return true;
    
    if (!isCallExpression(parentPath))
        return false;
    
    return parentPath.node.callee.name === 'defineComponent';
};

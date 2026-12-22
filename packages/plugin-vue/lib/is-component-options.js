export const isComponentOptions = ({parentPath}) => {
    if (parentPath.isExportDefaultDeclaration())
        return true;
    
    return parentPath.isCallExpression() && parentPath.node.callee.name === 'defineComponent';
};

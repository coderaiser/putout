const {isIdentifier} = types;

export const traverse = ({push}) => ({
    '__identifier = __a'(path) {
        const {parentPath} = path;
        
        if (parentPath.isMemberExpression())
            return;
        
        if (!parentPath.isExpressionStatement())
            return;
        
        push(path);
    },
});

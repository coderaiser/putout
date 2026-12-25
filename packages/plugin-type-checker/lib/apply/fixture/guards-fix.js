const {isIdentifier} = types;

const isMatch = createTypeChecker([
    '-: parentPath -> MemberExpression',
    '+: parentPath -> ExpressionStatement',
]);

export const traverse = ({push}) => ({
    '__identifier = __a'(path) {
        const {parentPath} = path;
        
        if (!isMatch(path))
            return;
        
        push(path);
    },
});

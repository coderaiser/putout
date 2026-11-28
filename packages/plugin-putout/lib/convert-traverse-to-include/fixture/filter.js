export const traverse = ({push}) => ({
    AssignmentExpression(path) {
        const {left} = path.node;
        
        if (!isIdentifier(left))
            return;
        
        if (left.name === 'exports')
            return;
        
        push(path);
    },
});

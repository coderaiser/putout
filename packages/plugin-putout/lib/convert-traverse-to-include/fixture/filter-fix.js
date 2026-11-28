export const include = () => [
    'AssignmentExpression',
];
export const filter = (path) => {
    const {left} = path.node;
    
    if (!isIdentifier(left))
        return false;
    
    if (left.name === 'exports')
        return false;
    
    return true;
};

const isA = (a) => a;

const isMatch = createTypeChecker([
    ['-: node -> !', isA],
    ['+: node.a -> -'],
]);

export const fix = (path) => {
    if (!isMatch(path))
        return;
    
    path.remove();
};

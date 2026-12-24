const isInside = (path) => path.node;
const isNext = (path) => path.parentPath;

export const isLast = createTypeChecker([
    ['-: -> !', isInside],
    ['+: -> !', isNext],
]);

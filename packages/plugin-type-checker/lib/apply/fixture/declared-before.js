const isInside = (path) => path.node;
const isNext = (path) => path.parentPath;

export const isLast = (path) => isInside(path) && !isNext(path);

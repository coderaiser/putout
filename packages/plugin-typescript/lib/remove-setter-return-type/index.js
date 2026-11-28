export const report = () => 'Avoid setter return type';

export const fix = (path) => {
    delete path.node.returnType;
};

export const include = () => [
    'TSMethodSignature',
];
export const filter = (path) => {
    const {kind} = path.node;
    
    if (kind !== 'set')
        return false;
    
    return path.node.returnType;
};

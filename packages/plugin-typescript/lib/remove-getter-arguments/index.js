export const report = () => 'Avoid getter arguments';

export const fix = (path) => {
    path.node.params = [];
};

export const include = () => [
    'TSMethodSignature',
];
export const filter = (path) => {
    const {kind} = path.node;
    
    if (kind !== 'get')
        return false;
    
    return path.node.params.length;
};

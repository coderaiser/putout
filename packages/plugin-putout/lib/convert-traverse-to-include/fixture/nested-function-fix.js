export const include = () => [
    'Identifier',
];
export const filter = (path) => {
    const check = () => {
        return true;
    };
    
    if (!check())
        return false;
    
    return true;
};

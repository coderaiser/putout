import {operator, types} from 'putout';

const {
    isCallExpression,
    isIdentifier,
} = types;

const {remove} = operator;

export const report = () => `Avoid useless 'printer' option`;

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'ObjectProperty',
];
export const filter = (path) => {
    const {value} = path.node;
    
    if (value.value !== 'putout')
        return false;
    
    const {parentPath} = path.parentPath;
    
    if (!isCallExpression(parentPath))
        return false;
    
    const name = 'createTest';
    
    return isIdentifier(parentPath.node.callee, {
        name,
    });
};

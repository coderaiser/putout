import {operator, types} from 'putout';

const {
    isIdentifier,
    isObjectProperty,
} = types;

const {rename, getBinding} = operator;

export const report = () => `Avoid useless destructuring rename`;

export const fix = (path) => {
    const {left} = path.node;
    
    rename(path, left.name, path.parentPath.node.key.name);
    path.node.left = path.parentPath.node.key;
    path.parentPath.node.shorthand = true;
};

export const include = () => [
    'AssignmentPattern',
];
export const filter = (path) => {
    if (!isObjectProperty(path.parentPath))
        return false;
    
    if (!isIdentifier(path.node.left))
        return false;
    
    if (path.parentPath.node.shorthand)
        return false;
    
    const {name} = path.parentPath.node.key;
    
    if (name === path.node.right.name)
        return false;
    
    return !getBinding(path, name);
};

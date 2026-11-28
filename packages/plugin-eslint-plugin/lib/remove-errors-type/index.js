import {operator, types} from 'putout';

const {isIdentifier} = types;
const {remove} = operator;

export const report = () => `Remove 'type' field`;

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'ObjectProperty',
];
export const filter = (path) => {
    const {key} = path.node;
    
    if (!isIdentifier(key, {name: 'type'}))
        return false;
    
    const {parentPath} = path.parentPath.parentPath;
    
    return isIdentifier(parentPath.node.key, {
        name: 'errors',
    });
};

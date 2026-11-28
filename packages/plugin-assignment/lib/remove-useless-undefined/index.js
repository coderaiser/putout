import {operator, types} from 'putout';

const {
    isIdentifier,
    isAssignmentPattern,
} = types;

const {remove} = operator;

export const report = () => `Avoid useless 'undefined' in assignment pattern object`;

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'ObjectProperty',
];
export const filter = (path) => {
    const {parentPath} = path.parentPath;
    
    if (!isAssignmentPattern(parentPath))
        return false;
    
    const valuePath = path.get('value');
    
    return isIdentifier(valuePath.node, {
        name: 'undefined',
    });
};

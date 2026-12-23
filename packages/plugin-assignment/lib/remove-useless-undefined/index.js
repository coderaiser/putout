import {operator} from 'putout';

const {
    remove,
    createTypeChecker,
} = operator;

export const report = () => `Avoid useless 'undefined' in assignment pattern object`;

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'ObjectProperty',
];
export const filter = createTypeChecker([
    ['-: parentPath.parentPath -> !AssignmentPattern'],
    ['+: node.value.name', '=', 'undefined'],
]);

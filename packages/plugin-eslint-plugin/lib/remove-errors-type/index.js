import {operator} from 'putout';

const {
    remove,
    createTypeChecker,
} = operator;

export const report = () => `Remove 'type' field`;

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'ObjectProperty',
];
export const filter = createTypeChecker([
    ['-: node.key.name', '!=', 'type'],
    [
        '+: parentPath.parentPath.parentPath.node.key.name',
        '=',
        'errors',
    ],
]);

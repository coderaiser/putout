import {operator} from 'putout';

const {
    remove,
    createTypeChecker,
} = operator;

export const report = () => 'Remove empty export';

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'ExportNamedDeclaration',
];

export const filter = createTypeChecker([
    '-: node.declaration -> +',
    '+: node.specifiers.length -> -',
]);

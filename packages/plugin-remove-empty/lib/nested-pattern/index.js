import {operator} from 'putout';

const {
    remove,
    createTypeChecker,
} = operator;

export const report = () => `Avoid empty nested patterns`;

export const fix = (path) => remove(path.parentPath);

export const filter = createTypeChecker([
    '-: node.elements.length -> +',
    '-: node.properties.length -> +',
    '+: parentPath -> ObjectProperty',
]);

export const include = () => [
    'ArrayPattern',
    'ObjectPattern',
];

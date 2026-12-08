import {operator} from 'putout';

const {createTypeChecker} = operator;

export const report = () => 'Avoid setter return type';

export const fix = (path) => {
    delete path.node.returnType;
};

export const include = () => [
    'TSMethodSignature',
];

export const filter = createTypeChecker([
    ['-: node.kind', '!=', 'set'],
    ['+: node.returnType -> +'],
]);

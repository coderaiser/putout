import {operator} from 'putout';

const {createTypeChecker} = operator;

export const report = () => 'Avoid getter arguments';

export const fix = (path) => {
    path.node.params = [];
};

export const include = () => [
    'TSMethodSignature',
];

export const filter = createTypeChecker([
    ['-: node.kind', '!=', 'get'],
    ['+: node.params.length -> +'],
]);

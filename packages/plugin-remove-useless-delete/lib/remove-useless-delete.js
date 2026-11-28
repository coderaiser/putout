import {operator, types} from 'putout';

const {
    isMemberExpression,
    isOptionalMemberExpression,
} = types;

const {remove} = operator;

export const report = () => `Avoid useless 'delete'`;

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'UnaryExpression',
];
export const filter = (path) => {
    const {argument, operator} = path.node;
    
    if (operator !== 'delete')
        return false;
    
    if (isMemberExpression(argument))
        return false;
    
    return !isOptionalMemberExpression(argument);
};

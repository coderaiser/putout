import {operator, types} from 'putout';

const {
    isCallExpression,
    isSuper,
} = types;

const {remove} = operator;

export const report = () => `Avoid useless constructor`;

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'ClassMethod',
];
export const filter = ({node}) => {
    if (node.key.name !== 'constructor')
        return false;
    
    if (node.body.body.length > 1)
        return false;
    
    const [first] = node.body.body;
    
    return isCallExpression(first?.expression) && Boolean(isSuper(first.expression.callee));
};

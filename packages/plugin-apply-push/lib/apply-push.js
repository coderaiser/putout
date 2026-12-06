import {
    template,
    operator,
    types,
} from 'putout';

const {isArrowFunctionExpression} = types;
const {insertAfter, getBinding} = operator;
const createPush = template('const push = NAME.push.bind(NAME)');

export const report = () => `Use binded 'push'`;

export const match = () => ({
    '(__a) => __b.push(__a)': ({__b}, path) => {
        if (isArrowFunctionExpression(path.parentPath))
            return false;
        
        const {name} = __b;
        const pushBinding = getBinding(path, 'push');
        
        if (pushBinding)
            return false;
        
        return getBinding(path, name);
    },
});

export const replace = () => ({
    '(__a) => __b.push(__a)': ({__b}, path) => {
        const {name} = __b;
        const binding = getBinding(path, name);
        
        insertAfter(binding.path.parentPath, createPush({
            NAME: name,
        }));
        
        return 'push';
    },
});

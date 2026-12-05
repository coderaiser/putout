import {types} from 'putout';

export const report = () => `Avoid useless method-call declaration`;

export const match = () => ({
    'const __a = (__b) => __b.__c()': ({__a, __c}) => {
        if (__a.name !== __c.name)
            return false;
        
        return types[__a.name];
    },
});

export const replace = () => ({
    'const __a = (__b) => __b.__c()': '',
});

import {types} from 'putout';

const {isArrayExpression} = types;

export const report = () => `Use 'compareAny()' instead of '||' with 'compare()'`;

export const match = () => ({
    'compareAny(__a, __b) || compare(__a, __c)': ({__b}) => isArrayExpression(__b),
});

export const replace = () => ({
    'compare(__a, __b) || compare(__a, __c)': 'compareAny(__a, [__b, __c])',
    'compareAny(__a, __b) || compare(__a, __c)': ({__b, __c}) => {
        __b.elements.push(__c);
        
        return 'compareAny(__a, __b)';
    },
});

import {types, operator} from 'putout';

const {createTypeChecker} = operator;

const {isBlockStatement} = types;

export const report = () => `Avoid useless 'else'`;

export const match = () => ({
    'if (__a) __b; else __c': ({__b}) => {
        if (!isBlockStatement(__b))
            return isReturnLike(__b);
        
        if (!__b.body.length)
            return true;
        
        const latest = __b.body.at(-1);
        
        return isReturnLike(latest);
    },
});

export const replace = () => ({
    'if (__a) __b; else __c': ({__b}) => {
        if (isBlockStatement(__b) && !__b.body.length)
            return 'if (!__a) __c';
        
        return `{
            if (__a) __b;
            __c;
        }`;
    },
});

const isReturnLike = createTypeChecker([
    '+: -> ReturnStatement',
    '+: -> ContinueStatement',
    '+: -> BreakStatement',
]);

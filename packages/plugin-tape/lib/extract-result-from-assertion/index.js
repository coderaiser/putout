import {operator, types} from 'putout';

const {
    getBinding,
    createTypeChecker,
} = operator;

const {
    isIdentifier,
    isMemberExpression,
    isOptionalMemberExpression,
    isObjectExpression,
    isArrayExpression,
} = types;

const isIncludes = createTypeChecker([
    ['-: -> !MemberExpression'],
    ['+: property.name', '=', 'includes'],
]);

export const report = () => `Extract result from assertion`;
export const match = () => ({
    't.__(__a(__b))': ({__a}, path) => {
        if (getBinding(path, 'result'))
            return false;
        
        return !isIncludes(__a);
    },
    't.__a(__b, __c)': ({__a, __b, __c}, path) => {
        if (!/equal/i.test(__a.name))
            return false;
        
        if (isMemberExpression(__b) && __b.property.name === 'callCount')
            return false;
        
        if (isMemberExpression(__b))
            return false;
        
        if (isOptionalMemberExpression(__b))
            return false;
        
        const resultBinding = getBinding(path, 'result');
        const expectedBinding = getBinding(path, 'expected');
        
        if (resultBinding && expectedBinding)
            return false;
        
        if (!resultBinding && !isIdentifier(__b))
            return true;
        
        if (expectedBinding)
            return false;
        
        if (isArrayExpression(__c))
            return true;
        
        return isObjectExpression(__c);
    },
});

export const replace = () => ({
    't.__(__a.__b(__args).__c)': `{
        const {__c} = __a.__b(__args);
        t.__(__c);
    }`,
    't.__(__a(__b))': `{
        const result = __a(__b);
        t.__(result);
    }`,
    'deepEqual(__a, __array)': `{
        const expected = __array;  
        deepEqual(__a, expected);
    }`,
    'deepEqual(__a, __object)': `{
        const expected = __object;  
        deepEqual(__a, expected);
    }`,
    't.__a(__b, __c)': ({__b, __c}, path) => {
        const resultBinding = getBinding(path, 'result');
        const expectedBinding = getBinding(path, 'expected');
        
        if (!resultBinding && !expectedBinding)
            return `{
                const result = __b;
                const expected= __c;
                
                t.__a(result, expected);
            }`;
        
        if (!expectedBinding && !isIdentifier(__c))
            return `{
                const expected = __c;
                
                t.__a(__b, expected);
            }`;
        
        if (!resultBinding && !isIdentifier(__b))
            return `{
                const result = __b;
                
                t.__a(result, __c);
            }`;
    },
});

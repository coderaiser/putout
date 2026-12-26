import {operator, types} from 'putout';

const {
    createTypeChecker,
    getBinding,
} = operator;

const {isIdentifier, isFunction} = types;

const NAMES = [
    'filter',
    'find',
    'findIndex',
    'some',
    'every',
];

const isInitialized = (binding, {path}) => binding.path.node.end < path.node.start;
const isOtherFunction = (binding, {path}) => binding.path.getFunctionParent() !== path.getFunctionParent();

const isUninitialized = createTypeChecker([
    ['-: -> -'],
    ['-', isInitialized],
    ['-', isOtherFunction],
    ['+: kind', '=', 'const'],
    ['+: kind', '=', 'let'],
    ['+: kind', '=', 'var'],
]);

const isReady = ({name}, path) => {
    const binding = getBinding(path, name);
    
    return !isUninitialized(binding, {
        path,
    });
};

export const report = () => 'Avoid useless functions';

export const exclude = () => [
    '(__args__a) => __a.__b(__args__a)',
    '(__args__a) => {__a.__b(__args__a)}',
];

export const match = () => ({
    '(...__a) => __b(...__a)': ({__b}, path) => isReady(__b, path),
    '(...__a) => {__b(...__a)}': ({__b}, path) => isReady(__b, path),
    'async (__a, __b) => {return await __c(__a, __b);}': ({__c}, path) => isReady(__c, path),
    '(__a) => __b(__a)': ({__b}, path) => {
        if (isFunction(path.parentPath))
            return false;
        
        return isReady(__b, path);
    },
    '(__a) => __a': (vars, path) => {
        const {parentPath} = path;
        
        if (!parentPath.isCallExpression())
            return false;
        
        const calleePath = parentPath.get('callee');
        
        if (!calleePath.isMemberExpression())
            return false;
        
        const {property} = calleePath.node;
        
        if (!isIdentifier(property))
            return false;
        
        if (calleePath.node.computed)
            return false;
        
        const {name} = property;
        
        return NAMES.includes(name);
    },
});

export const replace = () => ({
    '(__a) => Boolean(__a)': 'Boolean',
    '(__a) => __a': 'Boolean',
    '(__a) => __a !== undefined': 'Boolean',
    '(...__a) => __b(...__a)': '__b',
    '(...__a) => {__b(...__a)}': '__b',
    'async (__a, __b) => {return await __c(__a, __b);}': '__c',
    '(__a) => __b(__a)': '__b',
});

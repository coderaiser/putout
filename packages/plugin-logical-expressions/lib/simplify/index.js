import {operator} from 'putout';

const {
    isSimple,
    replaceWith,
    createTypeChecker,
} = operator;

const is = (name) => (a) => a === name;

const isUnusedRoot = createTypeChecker([
    ['+: parentPath -> ExpressionStatement'],
    ['+: parentPath.node.operator', '=', '!'],
    ['-: key -> !', is('test')],
    ['+: parentPath -> IfStatement'],
    ['+: parentPath -> WhileStatement'],
    ['+: parentPath -> DoWhileStatement'],
    ['+: parentPath -> ForStatement'],
    ['+: parentPath -> ConditionalExpression'],
]);

const isNotInsideLogical = ({parentPath}) => !parentPath.isLogicalExpression();

const isValueUnused = (path) => isUnusedRoot(path.find(isNotInsideLogical));

export const report = () => 'Simplify logical expression';

export const match = () => ({
    'Boolean(__a) || __b': (vars, path) => isValueUnused(path),
    '__a(__args) && __b': ({__a, __b}, path) => {
        if (path.parentPath.isJSXExpressionContainer())
            return false;
        
        if (__a.name === 'Boolean')
            return isValueUnused(path);
        
        if (!path.parentPath.isExpressionStatement())
            return false;
        
        return isSimple(__b);
    },
});

export const replace = () => ({
    'Boolean(__a) || __b': '__a || __b',
    '__a(__args) && __b': ({__a}, path) => {
        if (__a.name === 'Boolean') {
            const leftPath = path.get('left');
            const [node] = leftPath.node.arguments;
            
            replaceWith(leftPath, node);
            
            return path;
        }
        
        return '__a(__args)';
    },
    '__a && __a !== null': '__a',
    '!(__a && !__b)': '!__a || __b',
    '!(!__a && __b)': '__a || !__b',
    '!(__a !== __b)': '__a === __b',
    '!(__a === __b)': '__a !== __b',
    '!__a === "__b"': '__a !== "__b"',
    
    '!__a instanceof __b': '!(__a instanceof __b)',
    '__a instanceof !__b': '!(__a instanceof __b)',
    '!__a instanceof !__b': '!(__a instanceof __b)',
    
    '!__a in __b': '!(__a in __b)',
    '__a in !__b': '!(__a in __b)',
    '!__a in !__b': '!(__a in __b)',
    
    '__a === __a': 'true',
    '__a == __a': 'true',
    '__a !== __a': 'false',
    '__a != __a': 'false',
    
    '__a === []': 'false',
    '__a == []': 'false',
    
    '__a === {}': 'false',
    '__a == {}': 'false',
    
    '__a && __b || __a && __c': '__a && (__b || __c)',
    '__a && __b && __a && __c': '__a && __b && __c',
    '__a || __b && __a || __c': '__a || __b || __c',
    
    '(__a || __b) && (__a || __c)': '__a || __b && __c',
    '(__a || __b) && (__c || __a)': '__a || __b && __c',
    '(__a || __b) && (__b || __c)': '__b || __a && __c',
    '(__a || __b) && (__c || __b)': '__b || __a && __c',
    
    '__a || __b && (__a || __c)': '__a || __b && __c',
    '__a || __b && (__c || __a)': '__a || __b && __c',
    '__a || __b && (__b || __c)': '__b || __a && __c',
    '__a || __b && (__c || __b)': '__b || __a && __c',
});

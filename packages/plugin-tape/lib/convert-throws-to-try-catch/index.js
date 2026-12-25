import {
    template,
    types,
    operator,
} from 'putout';

const {
    isRegExpLiteral,
    isStringLiteral,
    isCallExpression,
    isNewExpression,
    isIdentifier,
} = types;

const {
    insertBefore,
    getStringFromRegExp,
    createTypeChecker,
} = operator;

export const report = () => 'try-catch should be used instead of t.throws';

export const replace = () => ({
    't.throws(__a, __b)': ({__a, __b}, path) => {
        putTryCatch(__a, path);
        
        if (isMessage(__b))
            return 't.ok(error, __b)';
        
        return createAssertion(__b);
    },
    't.throws(__a, __b, __c)': ({__a, __b}, path) => {
        putTryCatch(__a, path);
        return createAssertion(__b, ', __c');
    },
});

const isMessage = createTypeChecker([
    '+: -> StringLiteral',
    '+: -> TemplateLiteral',
]);

function createAssertion(expected, message = '') {
    if (isRegExpLiteral(expected)) {
        const pattern = expected.pattern.replaceAll(/\\([^\w\s])/g, '$1');
        const string = getStringFromRegExp({
            pattern,
        });
        
        return `t.equal(error.message, '${string}'${message})`;
    }
    
    if (isErrorWithString(expected)) {
        const [{value}] = expected.arguments;
        
        return `t.equal(error.message, ${JSON.stringify(value)}${message})`;
    }
    
    return `t.deepEqual(error, __b${message})`;
}

function isErrorWithString(node) {
    if (!isCallExpression(node) && !isNewExpression(node))
        return false;
    
    const {callee} = node;
    
    if (!isIdentifier(callee) || !callee.name.endsWith('Error'))
        return false;
    
    return isStringLiteral(node.arguments[0]);
}

function putTryCatch(__a, path) {
    const tryCatchNode = template.ast.fresh(`
        const [error] = tryCatch(__a)
    `);
    
    tryCatchNode.declarations[0].init.arguments[0] = __a;
    
    insertBefore(path, tryCatchNode);
}

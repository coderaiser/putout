import {operator, types} from 'putout';

const {
    isArrayExpression,
    isStringLiteral,
    isIdentifier,
    isCallExpression,
} = types;

const {
    remove,
    setLiteralValue,
} = operator;

const SUCCESS = /^\+\s*:?\s*->\s*\+$/;
const FAIL = /^-(.*->\s*)(!?)(\w+)$/;
const FAIL_FN = /^-(.*->)\s*(!?)$/;

const mergeType = (value) => value.replace(FAIL, (m, prefix, not, typeName) => `+${prefix}${not ? '' : '!'}${typeName}`);
const mergeFn = (value) => value.replace(FAIL_FN, (m, prefix, not) => `+${prefix}${not ? '' : ' !'}`);
const merge = (value) => FAIL_FN.test(value) ? mergeFn(value) : mergeType(value);

export const report = ({path}) => {
    const {value} = path.node;
    
    return `'${value}' -> '${merge(value)}'`;
};

export const fix = ({path, success}) => {
    setLiteralValue(path, merge(path.node.value));
    remove(success);
};

export const traverse = ({push}) => ({
    ArrayExpression(path) {
        const {parentPath} = path;
        
        if (!isCallExpression(parentPath))
            return;
        
        if (!isIdentifier(parentPath.node.callee, {name: 'createTypeChecker'}))
            return;
        
        const elements = path.get('elements');
        const success = elements.pop();
        const fail = elements.pop();
        
        if (!fail)
            return;
        
        const successLiteral = getLiteral(success);
        const failLiteral = getLiteral(fail) || getFnLiteral(fail);
        
        if (!successLiteral || !failLiteral)
            return;
        
        if (!SUCCESS.test(successLiteral.node.value))
            return;
        
        const {value} = failLiteral.node;
        
        if (!FAIL.test(value) && !FAIL_FN.test(value))
            return;
        
        push({
            path: failLiteral,
            success,
        });
    },
});

function getLiteral(path) {
    if (isStringLiteral(path))
        return path;
    
    if (!isArrayExpression(path))
        return null;
    
    const elements = path.get('elements');
    
    if (elements.length !== 1)
        return null;
    
    const [element] = elements;
    
    if (isStringLiteral(element))
        return element;
    
    return null;
}

function getFnLiteral(path) {
    if (!isArrayExpression(path))
        return null;
    
    const elements = path.get('elements');
    
    if (elements.length !== 2)
        return null;
    
    const [element, fn] = elements;
    
    if (isStringLiteral(fn))
        return null;
    
    if (!isStringLiteral(element))
        return null;
    
    return element;
}

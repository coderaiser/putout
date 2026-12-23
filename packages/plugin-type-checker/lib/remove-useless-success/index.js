import {operator, types} from 'putout';

const isPrimitiveType = (m, prefix, sign) => `+${prefix}${FLIP[sign]}`;
const replaceBoolean = (m, prefix, not) => `+${prefix}${not ? '' : ' !'}`;
const isTypeName = (m, prefix, not, typeName) => `+${prefix}${not ? '' : '!'}${typeName}`;
const isMatch = (value) => ([re]) => re.test(value);

const {isStringLiteral} = types;

const {
    remove,
    setLiteralValue,
    createTypeChecker,
} = operator;

const SUCCESS = /^\+\s*:?\s*->\s*\+$/;
const FAIL = /^-(.*->\s*)(!?)(\w+)$/;
const FAIL_FN = /^-(.*->)\s*(!?)$/;
const FAIL_BOOLEAN = /^-(.*->\s*)([+-])$/;

const FLIP = {
    '+': '-',
    '-': '+',
};

const INVERT = {
    '=': '!=',
    '!=': '=',
    '>': '<=',
    '<': '>=',
    '>=': '<',
    '<=': '>',
};

const isComparisonOperator = (a) => a in INVERT;
const isFail = (a) => a.startsWith('-');

const isTypeChecker = createTypeChecker([
    ['-: parentPath -> !CallExpression'],
    ['-: parentPath.node.callee -> !Identifier'],
    ['+: parentPath.node.callee.name', '=', 'createTypeChecker'],
]);

const isOneElement = createTypeChecker([
    ['-: -> !ArrayExpression'],
    ['-: node.elements.length', '!=', 1],
    ['+: node.elements.0 -> StringLiteral'],
]);

const isFnTuple = createTypeChecker([
    ['-: -> !ArrayExpression'],
    ['-: node.elements.length', '!=', 2],
    ['-: node.elements.1 -> StringLiteral'],
    ['+: node.elements.0 -> StringLiteral'],
]);

const isComparison = createTypeChecker([
    ['-: -> !ArrayExpression'],
    ['-: node.elements.length', '!=', 3],
    ['-: node.elements.0 -> !StringLiteral'],
    ['-: node.elements.1 -> !StringLiteral'],
    ['-: node.elements.0.value -> !', isFail],
    ['+: node.elements.1.value ->', isComparisonOperator],
]);

const mergeType = (value) => value.replace(FAIL, isTypeName);
const mergeFn = (value) => value.replace(FAIL_FN, replaceBoolean);
const mergeBoolean = (value) => value.replace(FAIL_BOOLEAN, isPrimitiveType);

const RULES = [
    [FAIL_BOOLEAN, mergeBoolean],
    [FAIL_FN, mergeFn],
    [FAIL, mergeType],
];

const isMergeable = (value) => RULES.some(isMatch(value));

const merge = (value) => {
    const [, fn] = RULES.find(isMatch(value));
    return fn(value);
};

export const report = ({path, operatorPath}) => {
    const {value} = path.node;
    
    if (operatorPath) {
        const {value: operatorValue} = operatorPath.node;
        
        return `'${value}', '${operatorValue}' -> '${mergeComparison(value)}', '${INVERT[operatorValue]}'`;
    }
    
    return `'${value}' -> '${merge(value)}'`;
};

export const fix = ({path, operatorPath, success}) => {
    if (operatorPath) {
        setLiteralValue(path, mergeComparison(path.node.value));
        setLiteralValue(operatorPath, INVERT[operatorPath.node.value]);
        remove(success);
        
        return;
    }
    
    setLiteralValue(path, merge(path.node.value));
    remove(success);
};

export const traverse = ({push}) => ({
    ArrayExpression(path) {
        if (!isTypeChecker(path))
            return;
        
        const elements = path.get('elements');
        const success = elements.pop();
        const fail = elements.pop();
        
        if (!fail)
            return;
        
        const successLiteral = getLiteral(success);
        
        if (!successLiteral)
            return;
        
        if (!SUCCESS.test(successLiteral.node.value))
            return;
        
        if (isComparison(fail)) {
            const [path, operatorPath] = fail.get('elements');
            
            push({
                path,
                operatorPath,
                success,
            });
            
            return;
        }
        
        const failLiteral = getLiteral(fail) || getFnLiteral(fail);
        
        if (!failLiteral)
            return;
        
        const {value} = failLiteral.node;
        
        if (!isMergeable(value))
            return;
        
        push({
            path: failLiteral,
            success,
        });
    },
});

const mergeComparison = (value) => value.replace(/^-/, '+');

function getLiteral(path) {
    if (isStringLiteral(path))
        return path;
    
    if (!isOneElement(path))
        return null;
    
    return path.get('elements.0');
}

function getFnLiteral(path) {
    if (!isFnTuple(path))
        return null;
    
    return path.get('elements.0');
}

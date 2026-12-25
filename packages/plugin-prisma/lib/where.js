import {operator} from 'putout';
import {
    call,
    callback,
    getEntries,
    identifier,
    isArrayExpression,
    isNullLiteral,
    isObjectExpression,
    memberExpression,
    object,
    stringLiteral,
} from './ast.js';

const getName = ([name]) => name;
const {createTypeChecker} = operator;

const hasWildcard = ({value}) => /[%_\\]/.test(value);

const isPlainString = createTypeChecker([
    ['-: -> !StringLiteral'],
    ['-', hasWildcard],
    ['+: -> +'],
]);

const LOGICAL = [
    'AND',
    'OR',
    'NOT',
];

const same = (name) => (field, value) => call(field, name, [value]);

const nullable = (name, nullName) => (field, value) => {
    if (isNullLiteral(value))
        return call(field, nullName);
    
    if (isObjectExpression(value))
        return null;
    
    return call(field, name, [value]);
};

const pattern = (create) => (field, value, mode) => {
    if (!isPlainString(value))
        return null;
    
    return call(field, mode, [
        stringLiteral(create(value.value)),
    ]);
};

const PATTERNS = {
    contains: pattern((a) => `%${a}%`),
    startsWith: pattern((a) => `${a}%`),
    endsWith: pattern((a) => `%${a}`),
};

const OPERATORS = {
    equals: nullable('eq', 'isNull'),
    not: nullable('neq', 'isNotNull'),
    gt: same('gt'),
    gte: same('gte'),
    lt: same('lt'),
    lte: same('lte'),
    in: same('in'),
    notIn: same('notIn'),
};

const getCompound = (key, value) => {
    const entries = getEntries(value);
    
    if (!entries || entries.map(getName).join('_') !== key)
        return null;
    
    for (const [, a] of entries) {
        if (isObjectExpression(a))
            return null;
    }
    
    return entries;
};

const parseOperators = (entries, field) => {
    const map = Object.fromEntries(entries);
    const mode = map.mode?.value === 'insensitive' ? 'ilike' : 'like';
    const result = [];
    
    for (const [name, value] of entries) {
        if (name === 'mode')
            continue;
        
        const isPattern = Object.hasOwn(PATTERNS, name);
        
        if (!isPattern && !Object.hasOwn(OPERATORS, name))
            return null;
        
        if (map.mode && !isPattern)
            return null;
        
        const condition = isPattern ? PATTERNS[name](field, value, mode) : OPERATORS[name](field, value);
        
        if (!condition)
            return null;
        
        result.push(condition);
    }
    
    return result.length ? result : null;
};

export const parseWhere = (node, name) => {
    const entries = getEntries(node);
    
    if (!entries)
        return null;
    
    const plain = [];
    const conditions = [];
    
    for (const [key, value] of entries) {
        if (LOGICAL.includes(key) || isArrayExpression(value))
            return null;
        
        if (!isObjectExpression(value)) {
            plain.push([key, value]);
            continue;
        }
        
        const compound = getCompound(key, value);
        
        if (compound) {
            plain.push(...compound);
            continue;
        }
        
        const field = memberExpression(identifier(name), identifier(key));
        const list = parseOperators(getEntries(value) || [], field);
        
        if (!list)
            return null;
        
        conditions.push(...list);
    }
    
    return {
        plain,
        conditions,
    };
};

export const whereSteps = (node, param) => {
    if (!node)
        return [];
    
    const parsed = parseWhere(node, param);
    
    if (!parsed)
        return null;
    
    const {plain, conditions} = parsed;
    const steps = [];
    
    if (plain.length)
        steps.push(['where', [
            object(plain),
        ]]);
    
    for (const condition of conditions)
        steps.push(['where', [
            callback(param, condition),
        ]]);
    
    return steps;
};

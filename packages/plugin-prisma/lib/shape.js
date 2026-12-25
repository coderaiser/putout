import {operator} from 'putout';
import {
    arrayExpression,
    call,
    callback,
    getEntries,
    getStrings,
    identifier,
    isArrayExpression,
    isStringLiteral,
    isTrue,
    memberExpression,
    stringLiteral,
} from './ast.js';

const {createTypeChecker} = operator;

const isDirection = createTypeChecker([
    ['-: -> !StringLiteral'],
    ['+: value', '=', 'asc'],
    ['+: value', '=', 'desc'],
]);

const getTrueKeys = (node) => {
    const entries = getEntries(node);
    
    if (!entries?.length)
        return null;
    
    const keys = [];
    
    for (const [key, value] of entries) {
        if (key === '_count' || !isTrue(value))
            return null;
        
        keys.push(stringLiteral(key));
    }
    
    return keys;
};

export const selectSteps = (node) => {
    if (!node)
        return [];
    
    const keys = getTrueKeys(node);
    
    return keys && [
        ['select', keys],
    ];
};

export const includeSteps = (node) => {
    if (!node)
        return [];
    
    const keys = getTrueKeys(node);
    
    return keys?.map((key) => ['include', [key]]);
};

const parseOrder = (node, param) => {
    const entries = getEntries(node);
    
    if (entries?.length !== 1)
        return null;
    
    const [[field, direction]] = entries;
    
    if (!isDirection(direction))
        return null;
    
    const column = memberExpression(identifier(param), identifier(field));
    
    return callback(param, call(column, direction.value));
};

export const orderSteps = (node, param) => {
    if (!node)
        return [];
    
    const list = isArrayExpression(node) ? node.elements : [node];
    const orders = [];
    
    for (const item of list) {
        const order = parseOrder(item, param);
        
        if (!order)
            return null;
        
        orders.push(order);
    }
    
    const arg = isArrayExpression(node) ? arrayExpression(orders) : orders[0];
    
    return [
        ['orderBy', [arg]],
    ];
};

export const distinctSteps = (node) => {
    if (!node)
        return [];
    
    const keys = isStringLiteral(node) ? [node] : getStrings(node);
    
    return keys && [
        ['distinct', keys],
    ];
};

export const join = (...groups) => {
    const result = [];
    
    for (const group of groups) {
        if (!group)
            return null;
        
        result.push(...group);
    }
    
    return result;
};

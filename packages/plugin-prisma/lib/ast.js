import {types, operator} from 'putout';

const {createTypeChecker} = operator;

export const {
    arrayExpression,
    arrowFunctionExpression,
    awaitExpression,
    booleanLiteral,
    callExpression,
    identifier,
    isArrayExpression,
    isBooleanLiteral,
    isIdentifier,
    isNullLiteral,
    isObjectExpression,
    isStringLiteral,
    memberExpression,
    objectExpression,
    objectProperty,
    stringLiteral,
} = types;

export const call = (object, name, args = []) => callExpression(memberExpression(object, identifier(name)), args);

export const chain = (result, steps) => {
    for (const [name, args] of steps)
        result = call(result, name, args);
    
    return result;
};

export const callback = (name, body) => arrowFunctionExpression([
    identifier(name),
], body);

const property = ([key, value]) => {
    const shorthand = isIdentifier(value) && value.name === key;
    return objectProperty(identifier(key), value, false, shorthand);
};

export const object = (entries) => objectExpression(entries.map(property));

const isPlainProperty = createTypeChecker([
    ['-: -> !ObjectProperty'],
    ['-: computed', '=', true],
    ['+: key -> Identifier'],
]);

export const getEntries = (node) => {
    if (!isObjectExpression(node))
        return null;
    
    const entries = [];
    
    for (const property of node.properties) {
        if (!isPlainProperty(property))
            return null;
        
        entries.push([property.key.name, property.value]);
    }
    
    return entries;
};

export const getStrings = (node) => {
    if (!isArrayExpression(node))
        return null;
    
    for (const element of node.elements) {
        if (!isStringLiteral(element))
            return null;
    }
    
    return node.elements;
};

export const isTrue = createTypeChecker([
    '-: -> !BooleanLiteral',
    '+: value -> +',
]);
export const hasNested = (node) => {
    if (!isArrayExpression(node))
        return isObjectExpression(node);
    
    for (const element of node.elements) {
        if (isObjectExpression(element))
            return true;
    }
    
    return false;
};

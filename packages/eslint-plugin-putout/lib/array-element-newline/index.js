import {types, operator} from 'putout';
import {getIndent} from '../common.js';

const {createTypeChecker} = operator;

const {
    isArrayExpression,
    isMemberExpression,
    isCallExpression,
} = types;

const isString = (a) => typeof a === 'string';
const isBool = (a) => typeof a === 'boolean';
const isNumber = (a) => typeof a === 'number';

export const category = 'array';
export const report = () => 'Add newlines between array elements';

const regexp = /['"\da-zA-Z]+, ['"\da-zA-Z]/;

const isSupportedNode = createTypeChecker([
    ['-: -> -'],
    ['+: type', '=', 'Literal'],
    ['+: type', '=', 'Identifier'],
]);

export const filter = ({text, node}) => {
    if (isMemberExpression(node.parent))
        return false;
    
    const supported = node.elements.every(isSupportedNode);
    
    if (!supported)
        return false;
    
    if (isCallExpression(node.parent))
        return false;
    
    if (node.parent.parent.type === 'Property')
        return false;
    
    if (node.parent.type === 'Property' && node.parent.key.value !== 'plugins')
        return false;
    
    if (isArrayExpression(node.parent))
        return false;
    
    if (differentTypes(node))
        return false;
    
    if (/Statement/.test(node.parent.type))
        return false;
    
    if (isLongValues(node.elements))
        return false;
    
    if (node.elements.length < 5 && isShortValues(node.elements))
        return false;
    
    return regexp.test(text);
};

export const fix = ({text, node, getText}) => {
    const indent = getIndent({
        node,
        getText,
    });
    
    const inner = `${indent}    `;
    
    return text
        .replace(/,\s*(?=[^\]\s])/g, `,\n${inner}`)
        .replace(/^\[\s*/, `[\n${inner}`)
        .replace(/\s*]$/, `\n${indent}]`);
};

export const include = () => [
    'ArrayExpression',
];

function isShortValues(elements) {
    for (const {type, value} of elements) {
        if (!value)
            return true;
        
        if (type === 'Literal' && value.length > 1)
            return false;
    }
    
    return true;
}

function isLongValues(elements) {
    for (const {type, value} of elements) {
        if (type === 'Literal' && isString(value) && value.includes(','))
            return true;
    }
    
    return false;
}

function differentTypes({elements}) {
    let hasLiteral = false;
    let hasIdentifier = false;
    let hasBool = false;
    let hasStr = false;
    let hasNumber = false;
    
    for (const {type, value} of elements) {
        if (type === 'Literal') {
            hasLiteral = true;
            
            if (isString(value))
                hasStr = true;
            
            if (isBool(value))
                hasBool = true;
            
            if (isNumber(value))
                hasNumber = true;
            
            if (hasStr && hasBool)
                return true;
            
            if (hasStr && hasNumber)
                return true;
        }
        
        if (type === 'Identifier')
            hasIdentifier = true;
        
        if (hasLiteral && hasIdentifier)
            return true;
    }
    
    return false;
}

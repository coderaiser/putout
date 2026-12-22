import {template} from '@putout/engine-parser';
import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';

const isUndefined = (a) => typeof a === 'undefined';
const isString = (a) => typeof a === 'string';
const {extractExpression} = template;
const {keys} = Object;
const {isBlockStatement} = types;

const isObject = (a) => a && typeof a === 'object';
const hasMarker = (a) => isString(a) && a.includes('__');

const MAX_DEPTH = 4;

const isSingleDeclaration = createTypeChecker([
    ['-: key', '!=', 'declarations'],
    ['+: value.length', '=', 1],
]);

const isPlain = (node) => {
    if (!node.type || isBlockStatement(node))
        return false;
    
    for (const key of keys(node))
        if (hasMarker(node[key]))
            return false;
    
    return true;
};

const unwrap = (key, value) => {
    if (isSingleDeclaration({key, value}))
        return [[key, 0], value[0]];
    
    return [[key], value];
};

const collect = (templateNode, ignore) => {
    const leaves = [];
    const queue = [
        [
            templateNode,
            [],
            1,
        ],
    ];
    
    for (const [node, path, depth] of queue) {
        for (const key of keys(node)) {
            if (ignore.has(key))
                continue;
            
            const currentNode = node[key];
            const [steps, value] = unwrap(key, extractExpression(currentNode));
            
            const next = [
                ...path,
                ...steps,
            ];
            
            if (!isObject(value)) {
                if (!isUndefined(value) && !hasMarker(value))
                    leaves.push([next, value]);
                
                continue;
            }
            
            if (depth < MAX_DEPTH && isPlain(value))
                queue.push([value, next, depth + 1]);
        }
    }
    
    return leaves;
};

const get = (current, path) => {
    for (const key of path) {
        if (!isObject(current))
            return;
        
        const currentNode = current[key];
        
        current = extractExpression(currentNode);
    }
    
    return current;
};

const hasMismatch = (node) => ([path, value]) => get(node, path) !== value;
const findMismatch = (node, leaves) => leaves.find(hasMismatch(node));

const cache = new WeakMap();

const getLeaves = (templateNode, ignore) => {
    if (!templateNode.type)
        return [];
    
    if (cache.has(templateNode))
        return cache.get(templateNode);
    
    const leaves = collect(templateNode, ignore);
    
    cache.set(templateNode, leaves);
    
    return leaves;
};

export const matchFingerprint = (node, templateNode, ignore) => {
    const leaves = getLeaves(templateNode, ignore);
    const mismatch = findMismatch(node, leaves);
    
    if (!mismatch)
        return true;
    
    const [path, value] = mismatch;
    
    if (get(templateNode, path) === value)
        return false;
    
    cache.delete(templateNode);
    
    const freshLeaves = getLeaves(templateNode, ignore);
    
    return !findMismatch(node, freshLeaves);
};

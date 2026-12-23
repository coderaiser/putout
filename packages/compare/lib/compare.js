import {template} from '@putout/engine-parser';
import {createTypeChecker} from '@putout/type-checker';
import {runComparators} from './run-comparators.js';
import {matchFingerprint} from './fingerprint.js';
import {runTopLevelComparators} from './top-level-comparators.js';
import {
    isStr,
    isId,
    isPath,
    isEqualType,
} from './is.js';

export {
    getTemplateValues,
    setValues,
    getValues,
    findVarsWays,
} from './vars/index.js';

export {parseTemplate, isTemplate} from './is.js';

const {extractExpression} = template;
const addWaterMark = (a) => a;

const {keys} = Object;
const {isArray} = Array;
const noop = () => {};

const isEmptyArray = createTypeChecker([
    ['-: -> !', isArray],
    ['+: length -> -'],
]);

const compareType = (type) => (path) => path.type === type;
const superPush = (array) => (a, b, c = {}) => array.push([a, b, c]);
const maybeArray = (a) => isArray(a) ? a : [a];

const findParent = (path, type) => {
    const newPathNode = path.findParent(compareType(type));
    
    if (!newPathNode)
        return null;
    
    return newPathNode.node;
};

function parseNode(a) {
    if (isStr(a))
        return template.ast(a);
    
    if (!a.node)
        return a;
    
    return a.node;
}

export function compare(path, template, options = {}, equal = noop) {
    const {findUp = true} = options;
    
    if (!path && !template)
        return true;
    
    if (!path)
        return false;
    
    if (!template)
        return false;
    
    const node = addWaterMark(extractExpression(parseNode(path)));
    const templateNode = extractExpression(parseNode(template));
    
    equal(node, templateNode);
    
    if (isId(node, templateNode))
        return true;
    
    if (node.type === template)
        return true;
    
    if (runTopLevelComparators(node, templateNode))
        return true;
    
    if (findUp && isPath(path) && !isEqualType(node, templateNode)) {
        const {type} = templateNode;
        const newPathNode = findParent(path, type);
        
        return superCompareIterate(newPathNode, templateNode);
    }
    
    return superCompareIterate(node, templateNode);
}

export const compareAny = (path, templateNodes, options) => {
    templateNodes = maybeArray(templateNodes);
    
    for (const template of templateNodes) {
        if (compare(path, template, options))
            return true;
    }
    
    return false;
};

export const compareAll = (path, templateNodes, options) => {
    templateNodes = maybeArray(templateNodes);
    
    for (const template of templateNodes) {
        if (!compare(path, template, options))
            return false;
    }
    
    return true;
};

// @babel/template creates empty array directives
// extra duplicate value
const ignore = new Set([
    'loc',
    'start',
    'end',
    'directives',
    'extra',
    'raw',
    'comments',
    'leadingComments',
    'innerComments',
    'parent',
    'phase',
    'range',
    'trailingComments',
    'importKind',
    'exportKind',
    '__putout_runner_replace',
]);

function superCompareIterate(node, template) {
    if (!matchFingerprint(node, template, ignore))
        return false;
    
    let item = [node, template];
    
    const array = [item];
    const templateStore = {};
    const add = superPush(array);
    
    while (item = array.pop()) {
        const [node, template, {plain} = {}] = item;
        
        if (!node || isEmptyArray(node) && !isEmptyArray(template))
            return false;
        
        for (const key of keys(template)) {
            if (ignore.has(key))
                continue;
            
            const nodeValue = extractExpression(node[key]);
            const value = extractExpression(template[key]);
            
            const is = runComparators(nodeValue, value, {
                add,
                templateStore,
                plain,
            });
            
            if (!is)
                return false;
        }
    }
    
    return true;
}

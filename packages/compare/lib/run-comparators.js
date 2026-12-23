import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';
import log from './log.js';
import link from './link.js';
import {comparePlain} from './comparators/compare-plain.js';
import {comparePrimitives} from './comparators/compare-primitives.js';
import {
    isId,
    isBool,
    isObject,
    isArrays,
    isAny,
    isAnyStr,
    isAnyLiteral,
    isArgs,
    isEqualTypeParams,
    isJSXChildren,
    isJSXAttributes,
    isLinkedArgs,
    isLinkedId,
    isLinkedBool,
    isImports,
    isExports,
    isEqualAnyObject,
    isEqualAnyArray,
    isEqualBody,
    isEqualFunctionDeclarationBody,
    isEqualNop,
    isLinkedNode,
    isLinkedRegExp,
} from './is.js';

const {
    isClassBody,
    isBlock,
    isJSXText,
    isTemplateElement,
} = types;

const isPrimitive = (a) => typeof a !== 'object' || a === null;

const isEmptyBlock = createTypeChecker([
    ['-: -> !', isBlock],
    ['+: body.length -> -'],
]);

const second = (f) => (a, b) => f(b);

const comparators = [
    comparePrimitives,
    compareTemplateElements,
    compareJSXTexts,
    second(isClassBody),
    second(isEmptyBlock),
    second(isAny),
    isId,
    isBool,
    isEqualAnyArray,
    isEqualAnyObject,
    isEqualBody,
    isEqualFunctionDeclarationBody,
    isEqualNop,
    isEqualTypeParams,
    isLinkedRegExp,
    linkNodes,
    isAnyLiteral,
    second(isImports),
    second(isExports),
    second(isArgs),
    second(isJSXChildren),
    second(isJSXAttributes),
    addObject,
    compareArrays,
];

export const runComparators = (node, template, {add, templateStore, plain}) => {
    let i = -1;
    const n = comparators.length;
    
    log(template, node);
    
    if (plain)
        return comparePlain(node, template, {
            add,
        });
    
    if (isPrimitive(template))
        return comparePrimitives(node, template) || isAnyStr(template);
    
    const options = {
        add,
        templateStore,
    };
    
    while (++i < n) {
        const compare = comparators[i];
        
        if (compare(node, template, options))
            return true;
    }
    
    return false;
};

function compareArrays(node, template, {add}) {
    const is = isArrays(node, template);
    
    if (is)
        add(node, template);
    
    return is;
}

function compareTemplateElements(node, template) {
    if (!isTemplateElement(node) || !isTemplateElement(template))
        return false;
    
    const isValue = node.value.raw === template.value.raw;
    const isCooked = node.value.cooked === template.value.cooked;
    const isTail = node.tail === template.tail;
    
    return isValue && isCooked && isTail;
}

function linkNodes(node, template, {add, templateStore}) {
    const is = node
        && (isLinkedNode(template)
        || isLinkedArgs(template)
        || isLinkedId(node, template)
        || isLinkedBool(node, template));
    
    if (is)
        return link({
            add,
            value: template,
            nodeValue: node,
            templateStore,
        });
    
    return false;
}

function addObject(node, template, {add}) {
    const is = isObject(template);
    
    if (is)
        add(node, template);
    
    return is;
}

function compareJSXTexts(node, template) {
    if (!isJSXText(node) || !isJSXText(template))
        return false;
    
    return /^\s+$/.test(template.value) && /^\s+$/.test(node.value);
}

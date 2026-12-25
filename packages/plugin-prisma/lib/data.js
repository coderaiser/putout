import {getEntries, hasNested} from './ast.js';

export const isFlat = (node) => {
    const entries = getEntries(node);
    
    if (!entries)
        return true;
    
    for (const [, value] of entries) {
        if (hasNested(value))
            return false;
    }
    
    return true;
};

export const isFlatList = (node) => {
    const list = node.elements || [node];
    
    for (const item of list) {
        if (!isFlat(item))
            return false;
    }
    
    return true;
};

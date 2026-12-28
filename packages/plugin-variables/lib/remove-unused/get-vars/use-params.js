import {types} from 'putout';

const {
    isIdentifier,
    isAssignmentPattern,
} = types;

export const useParamsBeforeAssign = ({use}) => ({path, params}) => {
    const last = params.at(-1);
    const usedParams = params.slice(0, -1);
    
    if (!isAssignmentPattern(last))
        return;
    
    for (const param of usedParams) {
        if (isIdentifier(param))
            use(path, param.name);
    }
    
    return {
        path,
        params,
    };
};

export const useParamsBeforeLastUsed = ({use, isUsed}) => ({path, params}) => {
    let i = params.length;
    
    while (--i > 0) {
        const param = params[i];
        
        if (traverseIsUsed(isUsed, path, param))
            break;
    }
    
    while (--i >= 0) {
        if (!isIdentifier(params[i]))
            continue;
        
        use(path, params[i].name);
    }
    
    return {
        path,
        params,
    };
};

const traverseIsUsed = (isUsed, path, node) => {
    const {type} = node;
    
    if (type === 'Identifier')
        return isUsed(path, node.name);
    
    if (type === 'ObjectPattern')
        return isUsedObjectPattern(isUsed, path, node);
    
    if (type === 'AssignmentPattern')
        return isUsedAssignmentPattern(isUsed, path, node);
};

const isUsedAssignmentPattern = (isUsed, path, node) => {
    const {left} = node;
    const {type} = left;
    
    if (type === 'Identifier')
        return isUsed(path, left.name);
    
    if (type === 'ObjectPattern')
        return isUsedObjectPattern(isUsed, path, left);
};

const isUsedObjectPattern = (isUsed, path, node) => {
    for (const {value} of node.properties) {
        if (isIdentifier(value)) {
            if (isUsed(path, value.name))
                return true;
            
            continue;
        }
    }
    
    return false;
};

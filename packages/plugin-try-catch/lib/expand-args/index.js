import {operator, types} from 'putout';

const {
    isArrayExpression,
    isIdentifier,
    isLiteral,
    isObjectExpression,
    traverseFast,
} = types;

const {
    remove,
    getBinding,
    getBindingPath,
    extract,
    createTypeChecker,
} = operator;

const removeLoc = (node) => {
    traverseFast(node, (current) => {
        delete current.loc;
        delete current.start;
        delete current.end;
    });
    
    return node;
};

const isSupportedCallee = createTypeChecker([
    '-: node.object -> CallExpression',
    '+: node.object.elements.0 -> !SpreadElement',
]);

const isStatic = (node) => {
    if (isLiteral(node) || isIdentifier(node))
        return true;
    
    if (isArrayExpression(node))
        return node.elements.every(isStatic);
    
    if (isObjectExpression(node))
        return node.properties.every(isStaticProperty);
    
    return false;
};

const isStaticProperty = createTypeChecker([
    ['-: -> !ObjectProperty'],
    ['-: computed -> +'],
    ['+: value ->', isStatic],
]);

function isSameCall(path, {params, body}) {
    const [, ...passed] = path.node.arguments;
    
    if (passed.length > params.length)
        return false;
    
    if (!body.arguments.every(isStatic))
        return false;
    
    return params.every((param, i) => {
        if (!isIdentifier(param))
            return false;
        
        const {name} = param;
        
        if (!passed.length)
            return Boolean(getBinding(path, name));
        
        return isIdentifier(passed[i], {
            name,
        });
    });
}

export const report = () => `Expand 'tryCatch()' arguments`;

export const match = () => ({
    'tryCatch(__args)': ({__args}, path) => {
        const [fn] = __args;
        const {name} = fn;
        const bindingPath = getBindingPath(path, name);
        
        if (!bindingPath)
            return false;
        
        const initPath = bindingPath.get('init');
        
        if (!initPath.isFunction())
            return false;
        
        const bodyPath = initPath.get('body');
        
        if (!bodyPath.isCallExpression())
            return false;
        
        const calleePath = bodyPath.get('callee');
        
        if (!isSupportedCallee(calleePath))
            return false;
        
        if (!isSameCall(path, initPath.node))
            return false;
        
        const calleeName = extract(calleePath);
        
        return getBindingPath(path, calleeName);
    },
});

export const replace = () => ({
    'tryCatch(__args)': ({__args}, path) => {
        const [fn] = __args;
        const {name} = fn;
        
        const fnPath = getBindingPath(path, name);
        const {node} = fnPath.get('init.body');
        
        path.node.arguments = [node.callee, ...node.arguments].map(removeLoc);
        
        remove(fnPath);
        
        return path;
    },
});

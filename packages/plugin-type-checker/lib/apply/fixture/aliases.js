export const filter = (path) => {
    const {value} = path.node;
    
    if (value.value !== 'putout')
        return false;
    
    const namePath = path.get('name');
    const [first] = path.node.body;
    const name = 'createTest';
    
    if (namePath.node.object.name !== 'React')
        return false;
    
    return Boolean(isSuper(first?.callee)) && isIdentifier(namePath, {name});
};

const isInsideBlock = ({parentPath}) => isProgram(parentPath) || isBlockStatement(parentPath);

export function isGuarded(path) {
    const calleePath = path.get('callee');
    const objectPath = calleePath.get('object');
    
    if (path.node.init && path.node.init.value)
        return false;
    
    if (!isIdentifier(path.node.key, {name: 'type'}))
        return false;
    
    return !objectPath.isCallExpression();
}

export const isExpression = (path) => {
    const params = path.get('params');
    
    if (!params.length)
        return false;
    
    const [first] = params;
    
    if (first.isBinaryExpression())
        return true;
    
    return params[0].node.async || isCallExpression(first);
};

export function isAliased(path) {
    const {node} = path;
    const current = node.value;
    
    if (!current)
        return false;
    
    return isIdentifier(current, {
        name: 'a',
    });
}

export function isTypeName(path) {
    return isIdentifier(path, {
        name: 'a',
    }) || path.isReferenced === true;
}

export function isNeither(path) {
    if (!(path.node.a && path.node.b))
        return false;
    
    return true;
}

export function isNone(path) {
    if (path.node.skip)
        return false;
    
    return !(path.node.a || path.node.b);
}

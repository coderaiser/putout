function isComment(path) {
    if (path.node.a)
        return false;
    
    // note
    return true;
}

function getName(path) {
    if (!path.node)
        return false;
    
    return path.node.name;
}

function isBoth(path) {
    if (path.node.a && path.node.b)
        return false;
    
    return true;
}

function isLater(path) {
    if (!isNext(path.node))
        return false;
    
    return true;
}

const isNext = (a) => a;

function isNever(path) {
    if (path.node)
        return false;
    
    return false;
}

function isTwo(path, options) {
    if (path.node)
        return false;
    
    return true;
}

isHoisted(ast);

function isHoisted(path) {
    if (path.node)
        return false;
    
    return true;
}

function isScope(path) {
    if (!path.scope.hasBinding('a'))
        return false;
    
    return true;
}

function outer() {
    function isInner(path) {
        if (path.node)
            return false;
        
        return true;
    }
}

async function isAsync(path) {
    if (path.node)
        return false;
    
    return true;
}

function* isGenerator(path) {
    if (path.node)
        return false;
    
    return true;
}

const isExpression = (a) => a;

function isRest([a]) {
    if (a)
        return false;
    
    return true;
}

function isComputed({[a]: b}) {
    if (b)
        return false;
    
    return true;
}

function isStringKey({'a b': b}) {
    if (b)
        return false;
    
    return true;
}

function isDefault({a = 1}) {
    if (a)
        return false;
    
    return true;
}

function isElse(path) {
    if (path.node)
        return false;
    else
        return true;
}

function isLong(path) {
    if (path.node) {
        path.remove();
        return false;
    }
    
    return true;
}

function isAnd(path) {
    if (path.node.a && path.node.b)
        return false;
    
    return true;
}

function isUnknown(path) {
    if (path.node.a == 1)
        return false;
    
    return path.node.b ?? isUnknownValue(path);
}

function isNotMore(path) {
    if (!(path.node.a > 1))
        return false;
    
    return true;
}

function isSelf(path) {
    if (path.node)
        return false;
    
    return isSelf(path.parentPath);
}

function isDynamic(path) {
    if (path.node[path.key])
        return false;
    
    return true;
}

function isEmptyReturn(path) {
    if (path.node)
        return false;
    
    return;
}

function isPassedPath(path) {
    const namePath = path.get('name');
    
    if (isJsx(namePath))
        return false;
    
    return true;
}

function isPathParent(path) {
    const namePath = path.get('name');
    
    if (namePath.parentPath.node)
        return false;
    
    return true;
}

function isPathCopy(path) {
    const namePath = path.get('name');
    const {node} = namePath;
    
    if (node)
        return false;
    
    return true;
}

function isMutable(path) {
    let {node} = path;
    
    if (node)
        return false;
    
    return true;
}

function isWrongOptions(path) {
    if (!isIdentifier(path.node, {value: 'a'}))
        return false;
    
    return isIdentifier(path.node, {name: path.node.name});
}

function isUnknownObject(path) {
    if (path.node)
        return false;
    
    return !keys(path).length;
}

function isUnknownCallee(path) {
    if (path.node)
        return false;
    
    return path.get(path.key).isMemberExpression();
}

function isUnknownArgument(path) {
    if (path.node)
        return false;
    
    return isIdentifier(getNode(path));
}

function getSpecifiers(path) {
    if (!path.node)
        return false;
    
    return path.node.specifiers;
}

function isUnknownMethod(path) {
    if (!path.node)
        return false;
    
    return path.isReferenced();
}

function isNested(path) {
    const object = path.get.call(1);
    const body = path.node.get();
    const type = path.get(path.key);
    
    if (object)
        return false;
    
    return !isIdentifier(path, {});
}

function isLeadingComment(path) {
    /* leading */
    if (path.node)
        return false;
    
    return true;
}

function isInnerComment(path) {
    if (path.node) {
        return false;
    }
    
    return !isA(path, {
        // inner
    });
}

function isRestProperty({...rest}) {
    if (rest.node)
        return false;
    
    return true;
}

function isPlainGet(path) {
    const value = get('value');
    
    if (value)
        return false;
    
    return true;
}

function isDoubleGet(path) {
    const value = path.get('a', 'b');
    
    if (value)
        return false;
    
    return true;
}

function isCalled(path) {
    fn(path);
    
    return !path.node;
}

function isNameString(path) {
    if (path.node)
        return false;
    
    return isIdentifier(path.node, 'a');
}

function isNameAndMore(path) {
    if (path.node)
        return false;
    
    return isIdentifier(path.node, {
        name: 'a',
        b: 1,
    });
}

function isLiteralResult(path) {
    if (path.node)
        return false;
    
    return 'a';
}

function isUnknownGet(path) {
    const value = keys(path).get('a');
    
    if (value)
        return false;
    
    return true;
}

function isBadArray(path) {
    const [a, ...b] = path.node;
    
    if (a)
        return false;
    
    return true;
}

function isBadPattern(path) {
    const {a, ...b} = path.node;
    
    if (a)
        return false;
    
    return true;
}

function isRelationalHead(path) {
    if (path.node)
        return false;
    
    return !(path.node.a > 1) || !path.node.b;
}

function isRelationalTail(path) {
    if (path.node)
        return false;
    
    return !path.node.a && !(path.node.b > 1);
}

function isAndInIf(path) {
    if (path.node.a || path.node.b && path.node.c)
        return false;
    
    return true;
}

function isNegatedRelational(path) {
    if (!(path.node.a > 1 || path.node.b))
        return false;
    
    return true;
}

function isNullish(path) {
    if (path.node ?? path.parent)
        return false;
    
    return true;
}

function isUnknownSide(path) {
    if (path.node)
        return false;
    
    if (fn() || path.node)
        return false;
    
    return true;
}

function isNoArguments(path) {
    if (check())
        return false;
    
    return true;
}

function isUnknownName(path) {
    if (path.node)
        return false;
    
    return isIdentifier(path.node, {
        name: getName,
    });
}

function isDeclaredLater(path) {
    if (path.node)
        return false;
    
    return path.node.callee.isFunction();
}

const isFunction = (a) => a;

function isRelationalAnd(path) {
    if (path.node)
        return false;
    
    return path.node.a > 1 && !path.node.b;
}

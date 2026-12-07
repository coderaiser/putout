import {operator, types} from 'putout';

const {declare} = operator;
const {isFunction} = types;

const NAMES = [
    'setTimeout',
    'setInterval',
    'setImmediate',
];

const createDeclarations = (source) => {
    const result = {};
    
    for (const name of NAMES)
        result[name] = `import {${name}} from '${source}'`;
    
    return result;
};

const promises = declare(createDeclarations('node:timers/promises'));
const callbacks = declare(createDeclarations('node:timers'));

const isCall = (path) => path.parentPath.isCallExpression() && path.parentPath.node.callee === path.node;

const isAwaited = (path) => {
    const callPath = path.parentPath;
    const {parentPath} = callPath;
    
    if (parentPath.isAwaitExpression())
        return true;
    
    return parentPath.isForOfStatement() && parentPath.node.await && parentPath.node.right === callPath.node;
};

const hasCallback = (path) => isFunction(path.parentPath.node.arguments[0]);

const getKind = (path) => {
    if (!isCall(path))
        return null;
    
    if (isAwaited(path))
        return 'promises';
    
    if (hasCallback(path))
        return 'callbacks';
    
    return null;
};

const getPlugin = (path) => getKind(path) === 'promises' ? promises : callbacks;

// both kinds in one file would need the same name from two modules
const hasOtherKind = (path, kind) => {
    const {name} = path.node;
    const programPath = path.scope.getProgramParent().path;
    let result = false;
    
    programPath.traverse({
        ReferencedIdentifier(refPath) {
            if (refPath.node.name !== name || refPath.scope.hasBinding(name))
                return;
            
            if (getKind(refPath) !== kind) {
                result = true;
                refPath.stop();
            }
        },
    });
    
    return result;
};

export const report = (path) => promises.report(path);

export const fix = (path, options) => getPlugin(path).fix(path, options);

export const traverse = ({push, options}) => {
    const promisesVisitor = promises.traverse({
        push,
        options,
    }).ReferencedIdentifier;
    
    const callbacksVisitor = callbacks.traverse({
        push,
        options,
    }).ReferencedIdentifier;
    
    return {
        ReferencedIdentifier(path) {
            if (!NAMES.includes(path.node.name))
                return;
            
            const kind = getKind(path);
            
            if (!kind || hasOtherKind(path, kind))
                return;
            
            if (kind === 'promises')
                return promisesVisitor(path);
            
            callbacksVisitor(path);
        },
    };
};

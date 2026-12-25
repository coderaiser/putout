import {operator} from 'putout';
import {
    chain,
    getEntries,
    identifier,
    memberExpression,
} from './ast.js';
import {isInsideBatch, isQueryClient} from './client.js';

const {
    replaceWith,
    createTypeChecker,
} = operator;

const isModelCall = createTypeChecker([
    '-: node.callee -> !MemberExpression',
    '+: node.callee.object -> MemberExpression',
]);

const isInternalName = ({name}) => name.startsWith('$');

const isModel = createTypeChecker([
    ['-: computed', '=', true],
    ['-: property -> !Identifier'],
    ['-: property.name', '=', 'orm'],
    ['-: property', isInternalName],
    ['+: -> +'],
]);

const isUnused = createTypeChecker([
    '+: -> ExpressionStatement',
]);

const isCountAccess = createTypeChecker([
    ['-: -> !MemberExpression'],
    ['+: node.property.name', '=', 'count'],
]);

const parseArgs = (args, allowed) => {
    if (!args.length)
        return {};
    
    if (args.length > 1)
        return null;
    
    const entries = getEntries(args[0]);
    
    if (!entries)
        return null;
    
    for (const [key] of entries) {
        if (!allowed.includes(key))
            return null;
    }
    
    return Object.fromEntries(entries);
};

const hasRequired = (args, required) => {
    for (const key of required) {
        if (!args[key])
            return false;
    }
    
    return true;
};

const parseCall = (path, methods) => {
    if (!isModelCall(path))
        return null;
    
    const {callee} = path.node;
    
    const method = callee.property.name;
    
    if (!Object.hasOwn(methods, method))
        return null;
    
    if (!isModel(callee.object) || !isQueryClient(path, callee.object.object))
        return null;
    
    const {object, property} = callee.object;
    const {name} = property;
    
    const modelName = name[0].toUpperCase() + name.slice(1);
    const orm = memberExpression(memberExpression(object, identifier('orm')), identifier('public'));
    
    return {
        method,
        param: name[0].toLowerCase(),
        model: memberExpression(orm, identifier(modelName)),
    };
};

const getUsage = ({parentPath}) => {
    if (!parentPath.isAwaitExpression())
        return null;
    
    const upper = parentPath.parentPath;
    
    if (isUnused(upper))
        return 'unused';
    
    if (isCountAccess(upper))
        return 'count';
    
    return null;
};

export const createQueryRule = ({report, methods}) => {
    const build = (path) => {
        const parsed = parseCall(path, methods);
        
        if (!parsed || isInsideBatch(path))
            return null;
        
        const {
            allowed,
            required = [],
            steps,
            isCount,
            wrap,
        } = methods[parsed.method];
        
        const args = parseArgs(path.node.arguments, allowed);
        
        if (!args || !hasRequired(args, required))
            return null;
        
        const usage = isCount && getUsage(path);
        
        if (isCount && !usage)
            return null;
        
        if (wrap && !path.parentPath.isAwaitExpression())
            return null;
        
        const list = steps(args, parsed.param);
        
        if (!list)
            return null;
        
        const node = chain(parsed.model, list);
        
        return {
            node,
            usage,
            wrap,
            param: parsed.param,
        };
    };
    
    return {
        report: () => report,
        include: () => [
            'CallExpression',
        ],
        filter: (path) => Boolean(build(path)),
        fix: (path) => {
            const {
                node,
                usage,
                wrap,
                param,
            } = build(path);
            
            if (wrap)
                return replaceWith(path.parentPath, wrap(node, param));
            
            if (usage === 'count') {
                replaceWith(path, node);
                delete path.parentPath.node.extra;
                
                return replaceWith(path.parentPath.parentPath, path.parentPath.node);
            }
            
            replaceWith(path, node);
        },
    };
};

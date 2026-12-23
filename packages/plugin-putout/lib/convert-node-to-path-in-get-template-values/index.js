import {types, operator} from 'putout';

const {
    createTypeChecker,
    compare,
    replaceWith,
    getTemplateValues,
} = operator;

const {
    isVariableDeclarator,
    isArrayPattern,
} = types;

export const report = () => `Use 'path' instead of 'node' in 'getTemplateValues()'`;

const GET_TEMPLATE_VALUES_NODE = 'getTemplateValues(__a.node, __b)';

export const fix = ({path, __aPath, init}) => {
    if (compare(path, GET_TEMPLATE_VALUES_NODE)) {
        const {__a} = getTemplateValues(path, GET_TEMPLATE_VALUES_NODE);
        replaceWith(__aPath, __a);
        
        return;
    }
    
    replaceWith(__aPath, init);
};

export const traverse = ({push}) => ({
    'getTemplateValues(__a, __b)': (path) => {
        const {scope} = path;
        const {bindings} = scope;
        const __aPath = path.get('arguments.0');
        
        if (isPathNode(__aPath)) {
            push({
                path,
                __aPath,
            });
            
            return;
        }
        
        const {name} = __aPath.node;
        
        if (name === 'parentPath')
            return;
        
        const binding = bindings[name];
        
        if (!binding)
            return;
        
        const bindingNode = binding.path.node;
        
        if (!isVariableDeclarator(bindingNode))
            return;
        
        if (isArrayPattern(bindingNode.id))
            return;
        
        const {init} = bindingNode;
        
        if (compare(init, '__a.__b()'))
            return false;
        
        push({
            init,
            path,
            __aPath,
        });
    },
});

const isPathNode = createTypeChecker([
    ['-: -> !MemberExpression'],
    ['-: node.property -> !Identifier'],
    ['+: node.property.name', '=', 'node'],
]);

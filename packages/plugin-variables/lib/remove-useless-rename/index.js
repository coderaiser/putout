import {operator} from 'putout';

const {
    remove,
    createTypeChecker,
} = operator;

export const report = ({idName}) => `Avoid useless variable declaration with name '${idName}'`;

export const fix = ({path, binding, initName, idName}) => {
    binding.scope.rename(initName, idName);
    remove(path);
};

const isMatch = createTypeChecker([
    '-: parentPath.parentPath -> ExportNamedDeclaration',
    '-: node.init -> !Identifier',
    '+: node.id -> Identifier',
]);

const isSupportedBinding = createTypeChecker([
    ['-: referencePaths.length', '>', 1],
    ['-: path.node.id -> ObjectPattern'],
    ['+: path -> !ObjectPattern'],
]);

export const traverse = ({push}) => ({
    VariableDeclarator(path) {
        const {node} = path;
        
        const {id, init} = node;
        
        if (!isMatch(path))
            return;
        
        const {name} = init;
        
        if (id.name.length < name.length)
            return;
        
        if (id.name === name.toUpperCase())
            return;
        
        const binding = path.scope.bindings[name];
        
        if (!binding)
            return;
        
        if (!isSupportedBinding(binding))
            return;
        
        push({
            path,
            binding,
            initName: init.name,
            idName: id.name,
        });
    },
});

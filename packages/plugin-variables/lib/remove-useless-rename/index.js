import {operator} from 'putout';

const {
    remove,
    rename,
    createTypeChecker,
} = operator;

export const report = ({idName}) => `Avoid useless variable declaration with name '${idName}'`;

export const fix = ({path, bindingPath, initName, idName}) => {
    rename(bindingPath, initName, idName);
    remove(path);
};

const isMatch = createTypeChecker([
    '-: parentPath.parentPath -> ExportNamedDeclaration',
    '-: node.init -> !Identifier',
    '+: node.id -> Identifier',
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
        
        if (binding.referencePaths.length > 1)
            return;
        
        const bindingPath = binding.path;
        
        if (bindingPath.isVariableDeclarator() && bindingPath.get('id').isObjectPattern())
            return;
        
        if (bindingPath.isObjectPattern())
            return;
        
        push({
            path,
            bindingPath,
            initName: init.name,
            idName: id.name,
        });
    },
});

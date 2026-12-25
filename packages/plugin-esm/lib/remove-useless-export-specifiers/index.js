import {types, operator} from 'putout';

const {
    remove,
    createTypeChecker,
} = operator;

const {
    isExportNamedDeclaration,
    isTSDeclareFunction,
} = types;

export const report = () => `Avoid useless export specifier`;

export const fix = (path) => {
    remove(path);
};

const isMatch = createTypeChecker([
    '-: parentPath.parentPath -> TSModuleBlock',
    '+: parentPath.node.source -> -',
]);

export const traverse = ({push}) => ({
    ExportSpecifier(path) {
        const {node, scope} = path;
        const {local} = node;
        const {name} = local;
        
        if (!isMatch(path))
            return;
        
        const prev = path.parentPath.getPrevSibling();
        
        if (isTSDeclareFunction(prev))
            return;
        
        const binding = scope.bindings[name];
        
        if (binding) {
            if (isExportNamedDeclaration(binding.path.parentPath.parentPath))
                push(path);
            
            return;
        }
        
        push(path);
    },
});

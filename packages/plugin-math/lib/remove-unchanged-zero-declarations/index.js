import {operator} from 'putout';

const {
    remove,
    getBinding,
    createTypeChecker,
} = operator;

const isPlusOrMinus = (a) => /^[+-]$/.test(a);

const isZeroDeclarator = createTypeChecker([
    ['-: node.init -> !NumericLiteral'],
    ['-: node.init.value', '!=', 0],
    ['-: parentPath.parentPath -> ExportNamedDeclaration'],
    ['+: node.id -> Identifier'],
]);

const isSupportedBinding = createTypeChecker([
    ['-: constantViolations.length', '>', 0],
    ['+: referencePaths.length', '!=', 0],
]);

const isSupportedReference = createTypeChecker([
    ['-: parent -> !BinaryExpression'],
    ['+: parent.operator ->', isPlusOrMinus],
]);

export const report = () => 'Avoid unchanged zero declarations';
export const fix = ({path, referencePaths}) => {
    for (const ref of referencePaths) {
        remove(ref);
    }
    
    remove(path);
};

export const traverse = ({push}) => ({
    VariableDeclarator(path) {
        if (!isZeroDeclarator(path))
            return;
        
        const {name} = path.node.id;
        const binding = getBinding(path, name);
        
        if (!isSupportedBinding(binding))
            return;
        
        const {referencePaths} = binding;
        
        if (!referencePaths.every(isSupportedReference))
            return;
        
        push({
            path,
            referencePaths,
        });
    },
});

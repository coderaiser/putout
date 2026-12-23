export function isOneImport({parentPath}) {
    if (!parentPath.isImportDeclaration())
        return false;
    
    return parentPath.node.specifiers.length === 1;
}

import {createTypeChecker} from '@putout/type-checker';

export const getPathAfterRequires = (body) => {
    let path;
    
    for (path of body) {
        if (!isRequire(path))
            break;
    }
    
    return path;
};

const isRequire = createTypeChecker([
    ['-: -> !VariableDeclaration'],
    ['-: node.declarations.0.init -> !CallExpression'],
    ['-: node.declarations.0.init.callee -> !Identifier'],
    ['+: node.declarations.0.init.callee.name', '=', 'require'],
]);

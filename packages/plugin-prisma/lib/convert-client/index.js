import {template, operator} from 'putout';

const getRule = (a) => template.ast.fresh(a);

const {
    getBinding,
    replaceWith,
    replaceWithMultiple,
    createTypeChecker,
} = operator;

const IMPORTS = [
    `import postgres from '@prisma/orm-postgres/runtime'`,
    `import {contractFromJson} from '@prisma/orm-postgres/static'`,
    `import contractJson from './prisma/contract.json' with {type: 'json'}`,
];

const isPrismaImport = createTypeChecker([
    ['-: node.source.value', '!=', '@prisma/client'],
    ['-: node.specifiers.length', '!=', 1],
    ['-: node.specifiers.0 -> !ImportSpecifier'],
    ['+: node.specifiers.0.local.name', '=', 'PrismaClient'],
]);

const isPlainCreation = createTypeChecker([
    ['-: key', '!=', 'callee'],
    ['-: parentPath -> !NewExpression'],
    ['+: parentPath.node.arguments.length', '=', 0],
]);

export const report = () => `Use 'postgres()' instead of 'new PrismaClient()'`;

export const include = () => [
    'ImportDeclaration',
];

export const filter = (path) => {
    if (!isPrismaImport(path))
        return false;
    
    const {referencePaths} = getBinding(path, 'PrismaClient');
    
    for (const reference of referencePaths) {
        if (!isPlainCreation(reference))
            return false;
    }
    
    return Boolean(referencePaths.length);
};

export const fix = (path) => {
    const {referencePaths} = getBinding(path, 'PrismaClient');
    
    for (const reference of referencePaths) {
        replaceWith(reference.parentPath, template.ast.fresh(`postgres({
            contract: contractFromJson(contractJson),
            url: process.env.DATABASE_URL,
        })`));
    }
    
    replaceWithMultiple(path, IMPORTS.map(getRule));
};

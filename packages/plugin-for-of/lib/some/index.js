import {operator, template} from 'putout';

const {
    compare,
    getTemplateValues,
    replaceWith,
    replaceWithMultiple,
    createTypeChecker,
} = operator;

const SOME = '__a.some((__b) => __c)';

export const report = () => `Use 'for..of' instead of '.some()'`;

export const include = () => [
    'CallExpression',
];
export const filter = (path) => {
    if (!compare(path, SOME))
        return false;
    
    return isSupported(path);
};

export const fix = (path) => {
    const {__a, __b, __c} = getTemplateValues(path, SOME);
    
    if (isArrow(path))
        return fixArrow(path, __a, __b, __c);
    
    return fixDeclare(path, __a, __b, __c);
};

const createArrowBody = template(`{
    for (const %%item%% of %%items%%) {
        if (%%check%%) {
            return true;
        }
    }
    
    return false;
}`);

const createDeclareReplacement = template(`
    let %%id%% = false;
    
    for (const %%item%% of %%items%%) {
        if (%%check%%) {
            %%id%% = true;
            break;
        }
    }
`);

const isUnsupported = createTypeChecker([
    '+: node.arguments.0.body -> BlockStatement',
    '+: node.callee.object -> CallExpression',
    '+: parentPath.parentPath.parentPath -> ExportNamedDeclaration',
]);

const isArrowBody = (path) => path.parentPath.node.body === path.node;

const isArrow = createTypeChecker([
    ['-: parentPath -> !ArrowFunctionExpression'],
    ['+', isArrowBody],
]);

const isSingleDeclarator = (path) => path.parentPath.parentPath.node.declarations.length === 1;

const isDeclare = createTypeChecker([
    ['-: parentPath -> !VariableDeclarator'],
    ['-: parentPath.node.id -> !Identifier'],
    ['+', isSingleDeclarator],
]);

const isSupported = createTypeChecker([
    ['-', isUnsupported],
    ['+', isArrow],
    ['+', isDeclare],
]);

function fixArrow(path, items, item, check) {
    const arrowPath = path.parentPath;
    
    replaceWith(path, createArrowBody({
        item,
        items,
        check,
    }));
    
    arrowPath.node.expression = false;
}

function fixDeclare(path, items, item, check) {
    const declaratorPath = path.parentPath;
    const declarationPath = declaratorPath.parentPath;
    const {id} = declaratorPath.node;
    
    replaceWithMultiple(declarationPath, createDeclareReplacement({
        id,
        item,
        items,
        check,
    }));
}

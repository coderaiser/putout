import {types, operator} from 'putout';

const {
    compare,
    createTypeChecker,
} = operator;

const {
    isNumericLiteral,
    isStringLiteral,
    isNullLiteral,
    isBooleanLiteral,
    isIdentifier,
    isBigIntLiteral,
    tsAnyKeyword,
    tsUndefinedKeyword,
    tsNumberKeyword,
    tsNullKeyword,
    tsStringKeyword,
    tsBooleanKeyword,
    tsBigIntKeyword,
    tsSymbolKeyword,
} = types;

export const report = () => 'Remove useless type when declaring constant with primitive value';

export const match = () => ({
    'const __a: __ = __b': (vars, path) => isUselessType(path),
    'let __a: __ = __b': (vars, path) => isUselessType(path),
});

export const replace = () => ({
    'const __a: __ = __b': removeType,
    'let __a: __ = __b': removeType,
});

function getType(node) {
    if (isNumericLiteral(node))
        return tsNumberKeyword();
    
    if (isNullLiteral(node))
        return tsNullKeyword();
    
    if (isStringLiteral(node))
        return tsStringKeyword();
    
    if (isBooleanLiteral(node))
        return tsBooleanKeyword();
    
    if (isBigIntLiteral(node))
        return tsBigIntKeyword();
    
    if (isIdentifier(node, {name: 'undefined'}))
        return tsUndefinedKeyword();
    
    if (compare(node, 'Symbol()'))
        return tsSymbolKeyword();
    
    return tsAnyKeyword;
}

const isNotPrimitive = ({node}) => {
    const [{init}] = node.declarations;
    return getType(init) === tsAnyKeyword;
};

const isSameKeyword = ({node}) => {
    const [{id, init}] = node.declarations;
    return getType(init).type === id.typeAnnotation.typeAnnotation.type;
};

const isUselessType = createTypeChecker([
    ['-: node.declarations.0.id.typeAnnotation -> !TSTypeAnnotation'],
    ['-', isNotPrimitive],
    ['+: node.declarations.0.id.typeAnnotation.typeAnnotation -> TSAnyKeyword'],
    ['+', isSameKeyword],
]);

const removeType = ({__a}, path) => {
    delete __a.typeAnnotation;
    return path;
};

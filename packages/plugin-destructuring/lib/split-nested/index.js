import {
    types,
    template,
    operator,
} from 'putout';

const hasNestedDefaultAttribute = (a) => !isRestElement(a) && isNestedDefault(a);
const isNonBindingIdentifierKey = (bindings) => ({key}) => isIdentifier(key) && !bindings[key.name];

const {
    insertAfter,
    createTypeChecker,
} = operator;

const {
    objectProperty,
    isObjectPattern,
    objectPattern,
    assignmentPattern,
    variableDeclaration,
    variableDeclarator,
    isRestElement,
    isIdentifier,
    isLiteral,
    isExportNamedDeclaration,
} = types;

const buildDeclaration = template(`
    const %%__b%% = %%__a%%
`);

export const report = () => 'Avoid nested destructuring';

export const match = () => ({
    'const {__a: {__b}} = __c': matchConst,
    'const {__a: {__b: __c}} = __d': matchConst,
    'const {__a: {__b = __c}} = __d': matchConst,
    'const __a = __b': matchNestedDefault,
});

export const replace = () => ({
    'const {__a: {__b}} = __c': 'const {__a} = __c, {__b} = __a',
    'const {__a: {__b: __c}} = __d': 'const {__a} = __d, {__b: __c} = __a',
    'const {__a: {__b = __c}} = __d': 'const {__a} = __d, {__b = __c} = __a',
    'const __a = __b': replaceNestedDefault,
    'function f({ __a: { __b } }) {}': replaceArg,
    'function f({ __a: { __b: __c } }) {}': replaceArg,
});

function matchConst({__a, __c}, path) {
    const bindings = path.scope.getAllBindings();
    
    if (bindings[__a.name])
        return false;
    
    return !isObjectPattern(__c);
}

const isNestedDefault = createTypeChecker([
    '-: value -> !AssignmentPattern',
    '+: value.left -> ObjectPattern',
    '+: value.left -> ArrayPattern',
]);

const isConstant = createTypeChecker([
    ['+', isLiteral],
    ['+: properties.length', '=', 0],
    ['+: elements.length', '=', 0],
]);

const isMovable = createTypeChecker([
    ['+: -> RestElement'],
    ['-: computed', '=', true],
    ['+: value -> Identifier'],
    ['+: value.right', isConstant],
]);

function matchNestedDefault({__a}, path) {
    if (!isObjectPattern(__a))
        return false;
    
    if (isExportNamedDeclaration(path.parentPath))
        return false;
    
    const {properties} = __a;
    const index = properties.findIndex((a) => !isRestElement(a) && isNestedDefault(a));
    
    if (index < 0)
        return false;
    
    if (!properties.slice(index).every(isMovable))
        return false;
    
    const bindings = path.scope.getAllBindings();
    
    return properties
        .filter(hasNestedDefaultAttribute)
        .every(isNonBindingIdentifierKey(bindings));
}

function replaceNestedDefault({__a}, path) {
    const nested = [];
    const properties = [];
    
    for (const property of __a.properties) {
        if (isRestElement(property) || !isNestedDefault(property)) {
            properties.push(property);
            continue;
        }
        
        const {key, value} = property;
        const outer = objectProperty(key, assignmentPattern(key, value.right), false, true);
        
        properties.push(outer);
        nested.push(variableDeclaration('const', [
            variableDeclarator(value.left, key),
        ]));
    }
    
    path.node.declarations[0].id = objectPattern(properties);
    
    for (const declaration of nested.reverse()) {
        insertAfter(path, declaration);
    }
    
    return path;
}

function replaceArg({__a, __b, __c}, path) {
    const {properties} = path.node.params[0];
    const [first] = properties;
    
    first.value = first.key;
    
    const declaration = buildDeclaration({
        __a,
        __b: objectPattern([
            objectProperty(__b, __c || __b),
        ]),
    });
    
    path.node.body.body.unshift(declaration);
    
    return path;
}

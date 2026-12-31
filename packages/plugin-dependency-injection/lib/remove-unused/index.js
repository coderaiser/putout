import {types, operator} from 'putout';

const {
    isClass,
    isThisExpression,
    isStringLiteral,
    isIdentifier,
    isAssignmentPattern,
} = types;

const {
    remove,
    createTypeChecker,
} = operator;

export const report = (path) => `Avoid unused injection: '${getName(path)}'`;

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'TSParameterProperty',
];

export const filter = createTypeChecker([
    ['-', isInUndecoratedClass],
    ['-', isUsedInConstructor],
    ['-', isUsedInClass],
    ['+: node.accessibility', '=', 'private'],
]);

function isInUndecoratedClass(path) {
    return !path.find(isClass).node.decorators;
}

function isUsedInConstructor(path) {
    const name = getName(path);
    const {parameter} = path.node;
    const id = isAssignmentPattern(parameter) ? parameter.left : parameter;
    let used = false;
    
    path.parentPath.traverse({
        Identifier({node}) {
            if (node !== id && node.name === name)
                used = true;
        },
    });
    
    return used;
}

function getName(path) {
    const {parameter} = path.node;
    
    if (isAssignmentPattern(parameter))
        return parameter.left.name;
    
    return parameter.name;
}

function isUsedInClass(path) {
    const name = getName(path);
    const classPath = path.find(isClass);
    let used = false;
    
    const isName = (node) => isIdentifier(node, {
        name,
    }) || isStringLiteral(node, {
        value: name,
    });
    
    classPath.traverse({
        MemberExpression({node}) {
            const {
                object,
                property,
                computed,
            } = node;
            
            const dynamic = computed && isThisExpression(object) && !isStringLiteral(property);
            
            if (dynamic || isName(property))
                used = true;
        },
        ObjectProperty(path) {
            if (path.parentPath.isObjectPattern() && isName(path.node.key))
                used = true;
        },
    });
    
    return used;
}

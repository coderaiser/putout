import {
    types,
    template,
    operator,
} from 'putout';

const {
    isIdentifier,
    stringLiteral,
    booleanLiteral,
    returnStatement,
} = types;

const {
    compare,
    remove,
    insertAfter,
    createTypeChecker,
} = operator;

const isPush = ({node}) => isIdentifier(node.value, {
    name: 'push',
});

const isPushCall = (node) => compare(node, 'push(path)');
const isLastNotPush = ({node}) => !isPushCall(node.body.body.at(-1));

const isPushBlock = createTypeChecker([
    ['-: node.body -> !BlockStatement'],
    ['-: node.body.body.length', '!=', 1],
    ['+: node.body.body.0', isPushCall],
]);

const isSingleMethod = createTypeChecker([
    ['-: -> !ObjectExpression'],
    ['-: node.properties.length', '!=', 1],
    ['+: node.properties.0 -> ObjectMethod'],
]);

const isGuarded = createTypeChecker([
    ['-: node.body.body.length', '<', 2],
    ['-', isLastNotPush],
    ['-', hasReturnValue],
    ['-', hasSeveralPushes],
    ['+: -> +'],
]);

const isInclude = createTypeChecker([
    ['+', isPush],
    ['+', isPushBlock],
]);

export const report = () => 'Includer should be used instead of Traverser';

export const match = () => ({
    'module.exports.traverse = __a': (vars, path) => {
        const objectPath = path.get('right.body');
        
        if (!objectPath.isObjectExpression())
            return false;
        
        return objectPath.get('properties').every(isInclude);
    },
    'export const traverse = ({push}) => __a': (vars, path) => {
        const objectPath = getObjectPath(path);
        
        if (!isSingleMethod(objectPath))
            return false;
        
        return isGuarded(objectPath.get('properties.0'));
    },
});

export const replace = () => ({
    'module.exports.traverse = __a': (vars, path) => {
        const node = template.ast.fresh('module.exports.include = () => []');
        const properties = path.get('right.body.properties');
        
        for (const propertyPath of properties.filter(isInclude)) {
            node.right.body.elements.push(stringLiteral(getName(propertyPath)));
            remove(propertyPath);
        }
        
        return node;
    },
    'export const traverse = ({push}) => __a': (vars, path) => {
        const methodPath = getObjectPath(path).get('properties.0');
        const bodyPath = methodPath.get('body');
        
        bodyPath.traverse({
            Function: skip,
            ReturnStatement: returnFalse,
        });
        
        bodyPath.node.body.splice(-1, 1, returnStatement(booleanLiteral(true)));
        
        const include = template.ast.fresh('export const include = () => []');
        const filter = template.ast.fresh('export const filter = (path) => {}');
        const [filterDeclarator] = filter.declaration.declarations;
        
        include.declaration.declarations[0].init.body.elements.push(stringLiteral(getName(methodPath)));
        
        filterDeclarator.init.params = methodPath.node.params;
        filterDeclarator.init.body = bodyPath.node;
        
        insertAfter(path, filter);
        
        return include;
    },
});

function getObjectPath(path) {
    return path.get('declaration.declarations.0.init.body');
}

function hasReturnValue(path) {
    let result = false;
    
    path.traverse({
        Function: skip,
        ReturnStatement({node}) {
            if (node.argument)
                result = true;
        },
    });
    
    return result;
}

function hasSeveralPushes(path) {
    let count = 0;
    
    path.traverse({
        Identifier({node}) {
            if (node.name === 'push')
                ++count;
        },
    });
    
    return count > 1;
}

function skip(path) {
    path.skip();
}

function returnFalse(path) {
    path.node.argument = booleanLiteral(false);
}

function getName(propertyPath) {
    const keyPath = propertyPath.get('key');
    const {node} = keyPath;
    
    if (keyPath.isIdentifier())
        return node.name;
    
    return node.value;
}

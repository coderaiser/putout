import {operator, types} from 'putout';

const transformKeyValue = ({key, value}) => [value.name, [key.name]];

const {
    createTypeChecker,
    replaceWith,
} = operator;

const {
    identifier,
    isIdentifier,
    isMemberExpression,
    isNumericLiteral,
    stringLiteral,
} = types;

const SIGNS = new Set(['+', '-']);
const isSign = (value) => SIGNS.has(value);

export const report = ({operation, name}) => `Convert arrow to checker: '${operation}', ${name}`;

export const fix = ({path, name, operation}) => {
    const [signPath, arrowPath] = path.get('elements');
    
    replaceWith(signPath, stringLiteral(operation));
    replaceWith(arrowPath, identifier(name));
};

export const traverse = ({push}) => ({
    CallExpression(path) {
        if (!isCheckerCall(path))
            return;
        
        for (const tuplePath of path.get('arguments.0.elements')) {
            if (!isArrowTuple(tuplePath))
                continue;
            
            const converted = analyze(tuplePath.node);
            
            if (!converted)
                return;
            
            const {name, operation} = converted;
            
            push({
                path: tuplePath,
                name,
                operation,
            });
        }
    },
});

const isCheckerCall = createTypeChecker([
    ['-: node.callee -> !Identifier'],
    ['-: node.callee.name', '!=', 'createTypeChecker'],
    ['+: node.arguments.0 -> ArrayExpression'],
]);

const isArrowTuple = createTypeChecker([
    ['-: -> !ArrayExpression'],
    ['-: node.elements.length', '!=', 2],
    ['-: node.elements.0 -> !StringLiteral'],
    ['-: node.elements.0.value -> !', isSign],
    ['-: node.elements.1 -> !ArrowFunctionExpression'],
    ['+: node.elements.1.body -> !BlockStatement'],
]);

const isSimpleProperty = createTypeChecker([
    ['-: -> !ObjectProperty'],
    ['-: computed', '=', true],
    ['-: key -> !Identifier'],
    ['+: value -> Identifier'],
]);

const isCheckedCall = createTypeChecker([
    ['-: -> !CallExpression'],
    ['-: callee -> !Identifier'],
    ['+: arguments.length', '=', 1],
]);

const isNegation = createTypeChecker([
    ['-: -> !UnaryExpression'],
    ['+: operator', '=', '!'],
]);

const getRoots = ({params}) => {
    if (params.length !== 1)
        return null;
    
    const [param] = params;
    
    if (isIdentifier(param))
        return new Map([
            [
                param.name,
                [],
            ],
        ]);
    
    if (!param.properties?.every(isSimpleProperty))
        return null;
    
    return new Map(param.properties.map(transformKeyValue));
};

const getSegment = ({computed, property}) => {
    if (!computed)
        return isIdentifier(property) ? property.name : null;
    
    if (!isNumericLiteral(property))
        return null;
    
    return String(property.value);
};

const getSelectorSegments = (current, roots) => {
    const segments = [];
    
    while (isMemberExpression(current)) {
        const segment = getSegment(current);
        
        if (segment === null)
            return null;
        
        segments.unshift(segment);
        current = current.object;
    }
    
    if (!isIdentifier(current) || !roots.has(current.name))
        return null;
    
    return [...roots.get(current.name), ...segments];
};

const buildOperation = ({sign, selector, not}) => {
    const command = [selector, not ? '-> !' : '']
        .filter(Boolean)
        .join(' ');
    
    if (!command)
        return sign;
    
    return `${sign}: ${command}`;
};

const analyze = ({elements}) => {
    const [signNode, arrow] = elements;
    const roots = getRoots(arrow);
    
    if (!roots)
        return null;
    
    const not = isNegation(arrow.body);
    const call = not ? arrow.body.argument : arrow.body;
    
    if (!isCheckedCall(call) || roots.has(call.callee.name))
        return null;
    
    const segments = getSelectorSegments(call.arguments[0], roots);
    
    if (!segments)
        return null;
    
    return {
        name: call.callee.name,
        operation: buildOperation({
            sign: signNode.value,
            selector: segments.join('.'),
            not,
        }),
    };
};

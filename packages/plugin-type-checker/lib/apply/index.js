import {operator, types} from 'putout';
import {
    createGuardsTraverse,
    fixGuards,
} from './guards.js';

const isLogicalType = (logical) => (item) => item.logical === logical ? item.items : item;
const buildChainOrNegate = (isOr) => (item) => buildChain(isOr ? '+' : '-', isOr ? item : negate(item));
const replace = (roots, segments) => (element, i) => !element || isIdentifier(element) && roots.set(element.name, [...segments, i]);
const getAlias = (context) => (declaration) => addAlias(declaration, context);
const transformKeyValue = ({key, value}) => [value.name, [key.name]];
const isNestedProperty = ([key, value]) => key !== 'loc' && hasComments(value);
const isOneDeclaration = (tuple) => tuple.length === 1;

const {
    createTypeChecker,
    replaceWith,
    getBinding,
} = operator;

const {
    VISITOR_KEYS,
    arrayExpression,
    booleanLiteral,
    callExpression,
    identifier,
    isBooleanLiteral,
    isIdentifier,
    isMemberExpression,
    isStringLiteral,
    numericLiteral,
    stringLiteral,
    variableDeclaration,
    variableDeclarator,
    isLogicalExpression,
    isVariableDeclaration,
    isArrayPattern,
    isObjectPattern,
    isBinaryExpression,
    isCallExpression,
} = types;

const PREDICATE = /^(is|has)[A-Z]/;

const ALIASES = new Set([
    'isFunction',
    'isLoop',
    'isClass',
]);

const COMPARISONS = {
    '===': '=',
    '!==': '!=',
    '>': '>',
    '<': '<',
    '>=': '>=',
    '<=': '<=',
};

const INVERTED = {
    '=': '!=',
    '!=': '=',
};

const getMultilineLoc = (line) => ({
    start: {
        line,
    },
    end: {
        line: line + 1,
    },
});

export const report = ({name}) => `Apply type checker to '${name}'`;

export const fix = (place) => {
    if (place.guards)
        return fixGuards(place);
    
    const {
        path,
        name,
        tuples,
    } = place;
    
    const array = arrayExpression(createElements(tuples));
    
    array.loc = getMultilineLoc(path.node.loc?.start.line || 1);
    
    const checker = callExpression(identifier('createTypeChecker'), [array]);
    
    if (path.isVariableDeclarator())
        return replaceWith(path.get('init'), checker);
    
    replaceWith(path, variableDeclaration('const', [
        variableDeclarator(identifier(name), checker),
    ]));
};

export const traverse = (options) => {
    const traverseGuards = createGuardsTraverse({
        analyzeGuards,
        createElements,
        hasComments,
    });
    
    return {
        ...traverseFunctions(options),
        ...traverseGuards(options),
    };
};

const traverseFunctions = ({push}) => ({
    'FunctionDeclaration|VariableDeclarator'(path) {
        const fnPath = path.isVariableDeclarator() ? path.get('init') : path;
        
        if (!isSupportedFunction(fnPath) || !isTopLevel(path.isVariableDeclarator() ? path.parentPath : path))
            return;
        
        if (path.isFunctionDeclaration() && isUsedBefore(path))
            return;
        
        const {name} = path.node.id;
        const tuples = analyze(path, fnPath.node);
        
        if (!tuples)
            return;
        
        push({
            path,
            name,
            tuples,
        });
    },
});

const isSupportedFunction = createTypeChecker([
    ['-: node.async', '=', true],
    ['-: node.generator', '=', true],
    ['+: -> FunctionDeclaration'],
    ['+: -> ArrowFunctionExpression'],
]);

const isTopLevel = createTypeChecker([
    '+: parentPath -> ExportNamedDeclaration',
    '+: parentPath -> Program',
]);

const createElements = (tuples) => {
    const isPlain = tuples.every(isOneDeclaration);
    
    return tuples.map((tuple) => {
        const elements = tuple.map(createElement);
        
        if (isPlain)
            return elements[0];
        
        return arrayExpression(elements);
    });
};

const createElement = ({type, value}) => {
    if (type === 'reference')
        return identifier(value);
    
    if (type === 'number')
        return numericLiteral(value);
    
    if (type === 'boolean')
        return booleanLiteral(value);
    
    return stringLiteral(value);
};

const toElement = (value) => ({
    type: typeof value,
    value,
});

function analyze(path, {body, params}) {
    const roots = getRoots(params);
    
    if (!roots || hasComments(body))
        return null;
    
    const context = {
        path,
        roots,
        literals: new Map(),
        paths: new Set(),
    };
    
    const tuples = body.type === 'BlockStatement' ? analyzeBlock(body.body, context) : analyzeExpression(body, context);
    
    if (!tuples?.some(isSuccess))
        return null;
    
    return tuples;
}

function analyzeGuards(guards, {top, param, body}) {
    const context = {
        path: top,
        roots: new Map([
            [
                param.name,
                [],
            ],
        ]),
        literals: new Map(),
        paths: new Set(),
    };
    
    for (const statement of body.body) {
        if (isVariableDeclaration(statement))
            addAliases(statement, context);
    }
    
    const tuples = [];
    
    for (const [index, guard] of guards.entries()) {
        const tree = parseCondition(guard.node.test, context);
        const isLast = index === guards.length - 1;
        const branch = tree && buildGuard(tree, isLast);
        
        if (!branch || !isReachable(guard, branch))
            return null;
        
        tuples.push(...branch);
    }
    
    return tuples;
}

function buildGuard(tree, isLast) {
    if (!isLast)
        return buildChain('-', tree);
    
    const negated = negate(tree);
    
    if (negated && !negated.logical)
        return buildChain('+', negated);
    
    const chain = buildChain('-', tree);
    
    return chain && [
        ...chain,
        [
            toElement('+: -> +'),
        ],
    ];
}

function isReachable(guard, branch) {
    for (const tuple of branch) {
        for (const {type, value} of tuple) {
            if (type !== 'reference')
                continue;
            
            const binding = guard.scope.getBinding(value);
            
            if (binding && !binding.scope.path.isProgram())
                return false;
        }
    }
    
    return true;
}

function analyzeExpression(node, context) {
    if (!isLogicalExpression(node))
        return null;
    
    return analyzeReturn(node, context);
}

function analyzeBlock(statements, context) {
    const tuples = [];
    const rest = statements.slice(0, -1);
    const last = statements.at(-1);
    
    if (last?.type !== 'ReturnStatement')
        return null;
    
    let count = 0;
    
    for (const statement of rest) {
        if (isVariableDeclaration(statement)) {
            if (!addAliases(statement, context))
                return null;
            
            continue;
        }
        
        const branch = analyzeIf(statement, context);
        
        if (!branch)
            return null;
        
        ++count;
        tuples.push(...branch);
    }
    
    const returned = analyzeReturn(last.argument, context);
    
    if (!returned || !count && returned.length < 2)
        return null;
    
    return [...tuples, ...returned];
}

const isSuccess = ([operation]) => operation.value.startsWith('+');

const hasOwnComments = createTypeChecker([
    '+: leadingComments.length -> +',
    '+: trailingComments.length -> +',
    '+: innerComments.length -> +',
]);

const hasComments = (node) => {
    if (!node || typeof node !== 'object')
        return false;
    
    if (hasOwnComments(node))
        return true;
    
    return Object
        .entries(node)
        .some(isNestedProperty);
};

function getRoots(params) {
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
    
    const {properties} = param;
    
    if (!properties?.every(isSimpleProperty))
        return null;
    
    return new Map(properties.map(transformKeyValue));
}

const isSimpleProperty = createTypeChecker([
    ['-: -> !ObjectProperty'],
    ['-: computed', '=', true],
    ['-: key -> !Identifier'],
    ['+: value -> Identifier'],
]);

const isStringAlias = createTypeChecker([
    '-: init -> !StringLiteral',
    '+: id -> Identifier',
]);

function addAliases({kind, declarations}, context) {
    if (kind !== 'const')
        return false;
    
    return declarations.every(getAlias(context));
}

function addAlias({id, init}, context) {
    const {
        roots,
        literals,
        paths,
    } = context;
    
    if (isStringAlias({id, init})) {
        literals.set(id.name, init.value);
        return true;
    }
    
    if (isPathGet(init)) {
        const segments = getSegments(init.callee.object, context);
        
        if (!segments || !isIdentifier(id))
            return false;
        
        const isAlias = paths.has(init.callee.object.name);
        const keys = init.arguments[0].value.split('.');
        
        paths.add(id.name);
        roots.set(id.name, [...segments, ...isAlias ? [] : ['node'], ...keys]);
        
        return true;
    }
    
    const segments = getSegments(init, context);
    
    if (!segments)
        return false;
    
    if (paths.has(init.name))
        return addPathElements(id, segments, context);
    
    if (isIdentifier(id)) {
        roots.set(id.name, segments);
        return true;
    }
    
    if (isArrayPattern(id))
        return id.elements.every(replace(roots, segments));
    
    if (!isObjectPattern(id) || !id.properties.every(isSimpleProperty))
        return false;
    
    for (const {key, value} of id.properties)
        roots.set(value.name, [...segments, key.name]);
    
    return true;
}

function addPathElements(id, segments, {roots, paths}) {
    if (!isArrayPattern(id) || !id.elements.every(isIdentifier))
        return false;
    
    for (const [index, {name}] of id.elements.entries()) {
        paths.add(name);
        roots.set(name, [...segments, index]);
    }
    
    return true;
}

const isPathGet = createTypeChecker([
    ['-: -> !CallExpression'],
    ['-: callee -> !MemberExpression'],
    ['-: callee.property.name', '!=', 'get'],
    ['-: arguments.length', '!=', 1],
    ['+: arguments.0 -> StringLiteral'],
]);

const isSingleStatementBlock = createTypeChecker([
    ['-: -> !BlockStatement'],
    ['+: body.length', '=', 1],
]);

const isBooleanReturn = createTypeChecker([
    '-: -> !ReturnStatement',
    '+: argument -> BooleanLiteral',
]);

const isIfWithoutElse = createTypeChecker([
    '-: -> !IfStatement',
    '+: alternate -> -',
]);

const getReturned = (node) => {
    if (isSingleStatementBlock(node))
        return getReturned(node.body[0]);
    
    if (!isBooleanReturn(node))
        return null;
    
    return node.argument.value ? '+' : '-';
};

function analyzeIf(node, context) {
    if (!isIfWithoutElse(node))
        return null;
    
    const sign = getReturned(node.consequent);
    const tree = sign && parseCondition(node.test, context);
    
    if (!tree)
        return null;
    
    return buildChain(sign, tree);
}

function analyzeReturn(node, context) {
    if (!node)
        return null;
    
    if (isBooleanLiteral(node)) {
        if (!node.value)
            return [];
        
        return [
            [
                toElement('+: -> +'),
            ],
        ];
    }
    
    if (!isBooleanChain(node, context))
        return null;
    
    const tree = parseCondition(node, context);
    
    return tree && buildReturn(tree);
}

function buildReturn(tree) {
    const {logical, items} = tree;
    
    if (!logical)
        return [
            buildTuple('+', tree),
        ];
    
    const last = items.at(-1);
    const isOr = logical === '||';
    const head = items
        .slice(0, -1)
        .map(buildChainOrNegate(isOr));
    
    const tail = buildReturn(last);
    
    if (!tail || !head.every(Boolean))
        return null;
    
    return [...head.flat(), ...tail];
}

function buildChain(sign, tree) {
    if (!tree)
        return null;
    
    const {logical, items} = tree;
    
    if (!logical)
        return [
            buildTuple(sign, tree),
        ];
    
    if (logical !== '||')
        return null;
    
    const chains = [];
    
    for (const item of items) {
        chains.push(buildChain(sign, item));
    }
    
    if (!chains.every(Boolean))
        return null;
    
    return chains.flat();
}

function negate(tree) {
    const {
        logical,
        items,
        kind,
        not,
        comparison,
    } = tree;
    
    if (logical) {
        const negated = items.map(negate);
        
        if (!negated.every(Boolean))
            return null;
        
        return group(logical === '||' ? '&&' : '||', negated);
    }
    
    if (kind !== 'comparison')
        return {
            ...tree,
            not: !not,
        };
    
    if (!INVERTED[comparison])
        return null;
    
    return {
        ...tree,
        comparison: INVERTED[comparison],
    };
}

const group = (logical, items) => ({
    logical,
    items: items.flatMap(isLogicalType(logical)),
});

const isGuard = (guard, checked) => guard.kind === 'truthy' && checked.kind === 'truthy' && !guard.not && !checked.not && checked.selector.startsWith(`${guard.selector}.`);

const isNot = createTypeChecker([
    ['-: -> !UnaryExpression'],
    ['+: operator', '=', '!'],
]);

function parseCondition(node, context) {
    if (isLogicalExpression(node)) {
        if (node.operator === '??')
            return null;
        
        const left = parseCondition(node.left, context);
        const right = parseCondition(node.right, context);
        
        if (!left || !right)
            return null;
        
        if (node.operator === '&&' && isGuard(left, right))
            return right;
        
        return group(node.operator, [left, right]);
    }
    
    if (isNot(node)) {
        const tree = parseCondition(node.argument, context);
        
        return tree && negate(tree);
    }
    
    if (isBinaryExpression(node))
        return parseComparison(node, context);
    
    if (isCallExpression(node))
        return parseCall(node, context);
    
    const selector = getSelector(node, context);
    
    if (selector === null)
        return null;
    
    return {
        kind: 'truthy',
        selector,
    };
}

const isLiteralValue = createTypeChecker([
    '+: -> StringLiteral',
    '+: -> NumericLiteral',
    '+: -> BooleanLiteral',
]);

function parseComparison({left, operator, right}, context) {
    const comparison = COMPARISONS[operator];
    const selector = getSelector(left, context);
    
    if (!comparison || !selector || !isLiteralValue(right))
        return null;
    
    return {
        kind: 'comparison',
        selector,
        comparison,
        value: right.value,
    };
}

const isMember = createTypeChecker([
    '+: -> MemberExpression',
    '+: -> OptionalMemberExpression',
]);

function parseCall({callee, arguments: args}, context) {
    if (isMember(callee)) {
        const type = getTypeName(callee.property.name);
        const selector = getSelector(callee.object, context, {
            allowPath: true,
        });
        
        if (callee.computed || selector === null)
            return null;
        
        if (!type)
            return parseAlias(callee.property.name, selector, args, context);
        
        const isAlias = context.paths.has(callee.object.name);
        const nameSelector = [selector, isAlias ? '' : 'node', 'name']
            .filter(Boolean)
            .join('.');
        
        return parseType(type, selector, args, {
            ...context,
            nameSelector,
        });
    }
    
    const {path, roots} = context;
    
    if (!isIdentifier(callee) || !args.length || roots.has(callee.name))
        return null;
    
    const {name} = callee;
    const [first, ...rest] = args;
    
    if (name === 'Boolean' && !rest.length)
        return parseCondition(first, context);
    
    const binding = getBinding(path, name);
    const type = getTypeName(name);
    const isTypeCheck = type && isTypesBinding(binding);
    
    const selector = getSelector(first, context, {
        allowPath: isTypeCheck,
    });
    
    if (selector === null || name === path.node.id?.name)
        return null;
    
    if (isTypeCheck)
        return parseType(type, selector, rest, {
            ...context,
            nameSelector: selector ? `${selector}.name` : 'name',
        });
    
    if (rest.length || binding && !isDeclaredBefore(binding, path))
        return null;
    
    return {
        kind: 'reference',
        selector,
        name,
    };
}

function parseAlias(name, selector, args, {path}) {
    if (args.length || !ALIASES.has(name))
        return null;
    
    const binding = getBinding(path, name);
    
    if (binding && !isDeclaredBefore(binding, path))
        return null;
    
    return {
        kind: 'reference',
        selector,
        name,
    };
}

function parseType(type, selector, options, context) {
    const checked = {
        kind: 'type',
        selector,
        type,
    };
    
    if (!options.length)
        return checked;
    
    if (options.length > 1 || !isNameOptions(options[0]))
        return null;
    
    const [{value}] = options[0].properties;
    const name = isStringLiteral(value) ? value.value : context.literals.get(value.name);
    
    if (!isString(name))
        return null;
    
    return group('&&', [
        checked, {
            kind: 'comparison',
            selector: context.nameSelector,
            comparison: '=',
            value: name,
        },
    ]);
}

const isNameOptions = createTypeChecker([
    ['-: -> !ObjectExpression'],
    ['-: properties.length', '!=', 1],
    ['-: properties.0.key.name', '!=', 'name'],
    ['+: properties.0.value -> StringLiteral'],
    ['+: properties.0.value -> Identifier'],
]);

const isString = (a) => typeof a === 'string';

function buildTuple(sign, tree) {
    const {
        kind,
        selector,
        not,
    } = tree;
    
    if (kind === 'truthy')
        return [
            toElement(buildOperation(sign, selector, `-> ${not ? '-' : '+'}`)),
        ];
    
    if (kind === 'type')
        return [
            toElement(buildOperation(sign, selector, `-> ${not ? '!' : ''}${tree.type}`)),
        ];
    
    if (kind === 'comparison')
        return [
            toElement(buildOperation(sign, selector)),
            toElement(tree.comparison),
            toElement(tree.value),
        ];
    
    return [
        toElement(buildOperation(sign, selector, not && '-> !', '->')), {
            type: 'reference',
            value: tree.name,
        },
    ];
}

const isBooleanChain = (node, context) => {
    if (isLogicalExpression(node))
        return node.operator !== '??' && isBooleanChain(node.left, context) && isBooleanChain(node.right, context);
    
    if (isMemberExpression(node))
        return PREDICATE.test(context.path.node.id.name);
    
    return isBoolean(node);
};

const isComparisonOperator = (a) => Boolean(COMPARISONS[a]);

const isPredicateCallee = (callee) => {
    const {name = ''} = callee.property || callee;
    
    return name === 'Boolean' || PREDICATE.test(name);
};

const isComparisonExpression = createTypeChecker([
    ['-: -> !BinaryExpression'],
    ['+: operator ->', isComparisonOperator],
]);

const isPredicateCall = createTypeChecker([
    ['-: -> !CallExpression'],
    ['+: callee ->', isPredicateCallee],
]);

const isBoolean = createTypeChecker([
    ['+', isNot],
    ['+', isComparisonExpression],
    ['+', isPredicateCall],
]);

const getTypeName = (name) => {
    const type = name.replace(/^is/, '');
    
    if (type === name || !VISITOR_KEYS[type])
        return '';
    
    return type;
};

const isTypesBinding = createTypeChecker([
    ['+: -> -'],
    ['+: path.node.init.name', '=', 'types'],
]);

const isUsedBefore = (path) => {
    const binding = getBinding(path, path.node.id.name);
    
    return binding.referencePaths.some((reference) => {
        if (reference.isExportNamedDeclaration())
            return false;
        
        return reference.node.start < path.node.start && !reference.getFunctionParent();
    });
};

const isHoisted = createTypeChecker([
    ['+: kind', '=', 'module'],
    ['+: kind', '=', 'hoisted'],
]);

const isDeclaredBefore = ({path, kind}, fnPath) => {
    if (isHoisted({kind}))
        return true;
    
    return path.node.start < fnPath.node.start;
};

function buildOperation(sign, selector, arrow, fallback) {
    const tail = arrow || selector && fallback;
    const command = [selector, tail]
        .filter(Boolean)
        .join(' ');
    
    if (!command)
        return sign;
    
    return `${sign}: ${command}`;
}

function getSelector(node, context, {allowPath} = {}) {
    const isElement = node.computed && context.paths.has(node.object.name);
    
    if (!allowPath && (isElement || context.paths.has(node.name)))
        return null;
    
    const segments = getSegments(node, context);
    
    if (!segments)
        return null;
    
    return segments.join('.');
}

const isStaticKey = createTypeChecker([
    '+: computed -> -',
    '+: property -> NumericLiteral',
]);

function getSegments(current, {roots, paths}) {
    const segments = [];
    
    while (isMember(current)) {
        const {computed, property} = current;
        
        if (!isStaticKey(current))
            return null;
        
        segments.unshift(computed ? property.value : property.name);
        current = current.object;
    }
    
    if (!isIdentifier(current) || !roots.has(current.name))
        return null;
    
    if (paths.has(current.name) && !unwrapPath(segments))
        return null;
    
    return [...roots.get(current.name), ...segments];
}

function unwrapPath(segments) {
    const [first] = segments;
    
    if (first === 'length')
        return true;
    
    const index = Number(Number.isInteger(first));
    
    if (segments.length === index)
        return true;
    
    const [property] = segments.splice(index, 1);
    
    return property === 'node';
}

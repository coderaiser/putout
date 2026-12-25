import {operator, types} from 'putout';

const {
    createTypeChecker,
    getBinding,
    insertBefore,
    replaceWith,
    remove,
} = operator;

const {
    arrayExpression,
    callExpression,
    identifier,
    ifStatement,
    returnStatement,
    unaryExpression,
    variableDeclaration,
    variableDeclarator,
    isIdentifier,
    isVariableDeclaration,
} = types;

const NAME = 'isMatch';

const isBareGuard = createTypeChecker([
    '-: -> !IfStatement',
    '-: alternate -> +',
    '+: consequent -> ReturnStatement',
]);

export const createGuardsTraverse = ({analyzeGuards, createElements, hasComments}) => ({push}) => {
    let isPushed = false;
    
    return {
        Function(path) {
            if (isPushed || getBinding(path, NAME))
                return;
            
            const [param] = path.node.params;
            const body = path.get('body');
            
            if (!param || !isIdentifier(param) || !body.isBlockStatement())
                return;
            
            const guards = getGuards(body.get('body'));
            
            if (guards.length < 2 || hasCommented(guards, hasComments))
                return;
            
            const top = path.find(isTopStatement);
            
            const tuples = analyzeGuards(guards, {
                top,
                param,
                body: body.node,
            });
            
            if (!tuples)
                return;
            
            isPushed = true;
            
            push({
                path,
                top,
                guards,
                name: NAME,
                param: param.name,
                elements: createElements(tuples),
                line: top.node.loc?.start.line || 1,
            });
        },
    };
};

const isTopStatement = createTypeChecker([
    '+: parentPath -> Program',
]);

const hasCommented = (guards, hasComments) => {
    for (const {node} of guards) {
        if (hasComments(node))
            return true;
    }
    
    return false;
};

const getGuards = (statements) => {
    const guards = [];
    
    for (const statement of statements) {
        if (isVariableDeclaration(statement.node) && !guards.length)
            continue;
        
        if (!isBareGuard(statement.node) || statement.node.consequent.argument)
            break;
        
        guards.push(statement);
    }
    
    return guards;
};

export const fixGuards = ({top, guards, name, param, elements, line}) => {
    const [first, ...rest] = guards;
    const array = arrayExpression(elements);
    
    array.loc = {
        start: {
            line,
        },
        end: {
            line: line + 1,
        },
    };
    
    const checker = variableDeclaration('const', [
        variableDeclarator(identifier(name), callExpression(identifier('createTypeChecker'), [array])),
    ]);
    
    checker.loc = top.node.loc;
    insertBefore(top, checker);
    
    const call = callExpression(identifier(name), [
        identifier(param),
    ]);
    
    replaceWith(first, ifStatement(unaryExpression('!', call), returnStatement()));
    
    for (const guard of rest)
        remove(guard);
};

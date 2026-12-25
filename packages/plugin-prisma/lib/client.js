import {operator, types} from 'putout';

const {createTypeChecker} = operator;
const {isFunction} = types;

const isPrismaName = createTypeChecker([
    ['-: -> !Identifier'],
    ['+: name', '=', 'prisma'],
]);

const isPrismaProperty = createTypeChecker([
    ['-: -> !MemberExpression'],
    ['-: object -> !ThisExpression'],
    ['+: property.name', '=', 'prisma'],
]);

export const isClient = createTypeChecker([
    ['+', isPrismaName],
    ['+', isPrismaProperty],
]);

const isTransactionCall = createTypeChecker([
    ['-: -> !CallExpression'],
    ['-: callee.object -> !', isClient],
    ['+: callee.property.name', '=', '$transaction'],
    ['+: callee.property.name', '=', 'transaction'],
]);

const isTransactionName = createTypeChecker([
    ['-: -> !Identifier'],
    ['+: name', '=', 'tx'],
]);

const isTransactionCallback = createTypeChecker([
    ['-: -> !', isFunction],
    ['+: parent', isTransactionCall],
]);

const isTransactionClient = (path, node) => isTransactionName(node) && Boolean(path.find(isTransactionCallback));

export const isQueryClient = (path, node) => isClient(node) || isTransactionClient(path, node);

const isBatchItem = createTypeChecker([
    ['-: parent -> !ArrayExpression'],
    ['+: parentPath.parent', isTransactionCall],
]);

export const isInsideBatch = (path) => Boolean(path.find(isBatchItem));

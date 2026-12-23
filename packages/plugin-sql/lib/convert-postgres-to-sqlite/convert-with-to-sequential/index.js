import {types, operator} from 'putout';

const {createTypeChecker} = operator;
const mapToAlias = (node) => [node.left.name, `${node.left.name}_id`];

const {
    stringLiteral,
    identifier,
    isCallExpression,
    tsAsExpression,
    tsLiteralType,
} = types;

const isReturning = createTypeChecker([
    ['-: callee -> !Identifier'],
    ['+: callee.name', '=', 'returning'],
]);

export const report = () => `Use sequential queries instead of 'WITH'`;
export const include = () => [
    'withNamed(__args)',
];

export const fix = (path) => {
    const args = path.node.arguments;
    const namedQueries = args.slice(0, -1);
    const finalStatement = args.at(-1);
    
    const aliases = new Map(namedQueries.map(mapToAlias));
    
    rewriteReferences(finalStatement, aliases);
    
    const statements = [
        ...namedQueries.map((node) => {
            const alias = aliases.get(node.left.name);
            const insertNode = node.right;
            
            rewriteReferences(insertNode, aliases);
            
            const returningIdx = insertNode.arguments.findIndex(isReturning);
            
            if (returningIdx >= 0) {
                const returningNode = insertNode.arguments[returningIdx];
                
                returningNode.arguments = [
                    tsAsExpression(identifier('id'), tsLiteralType(stringLiteral(alias))),
                ];
            }
            
            return insertNode;
        }),
        finalStatement,
    ];
    
    const arrayPath = path.parentPath;
    const index = arrayPath.node.elements.indexOf(path.node);
    
    arrayPath.node.elements.splice(index, 1, ...statements);
};

const rewriteReferences = (node, aliases) => {
    for (const arg of node.arguments) {
        if (isCallExpression(arg) && arg.callee.name === 'from') {
            const [fromArg] = arg.arguments;
            
            const alias = aliases.get(fromArg.name);
            
            if (alias)
                arg.arguments[0] = stringLiteral(`:${alias}`);
        }
        
        if (arg.arguments)
            rewriteReferences(arg, aliases);
    }
};

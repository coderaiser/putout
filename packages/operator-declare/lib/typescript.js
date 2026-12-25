import {types} from '@putout/babel';
import {compare} from '@putout/compare';
import {createTypeChecker} from '@putout/type-checker';

const isTypeName = (name) => ({node}) => hasTypeName(name, node);
const {isTSParameterProperty} = types;
const {isArray} = Array;

const TS_EXCLUDE = [
    'TSMethodSignature',
    'TSFunctionType',
    'TSDeclareMethod',
    'TSDeclareFunction',
    'TSParameterProperty',
    'TSTypeAliasDeclaration',
    'TSQualifiedName',
];

const isTypeDeclaration = createTypeChecker([
    ['+', 'TSTypeAliasDeclaration'],
    ['+', 'TSInterfaceDeclaration'],
    ['+', 'TSEnumDeclaration'],
    ['+', 'TSModuleDeclaration'],
    ['+', 'TSDeclareFunction'],
    ['+', 'ClassDeclaration'],
]);

export const isExcludedTS = ({type}) => TS_EXCLUDE.includes(type);

export const isDecoratedProperty = (path) => isTSParameterProperty(path) && path.node.decorators;

export function getDecoratorCallees(path) {
    const callees = [];
    
    for (const decorator of path.get('decorators')) {
        const expression = decorator.get('expression');
        
        if (compare(expression, '__a(__b)'))
            callees.push(expression.get('callee'));
    }
    
    return callees;
}

export const isDeclaredType = (name, path) => Boolean(path.find(isTypeName(name)));

function hasTypeName(name, {body, typeParameters}) {
    if (typeParameters)
        for (const param of typeParameters.params) {
            if (param.name.name === name)
                return true;
        }
    
    if (isArray(body))
        for (const statement of body) {
            const node = statement.declaration || statement;
            
            if (!node.id)
                continue;
            
            if (node.id.name !== name)
                continue;
            
            if (isTypeDeclaration(node))
                return true;
        }
    
    return false;
}

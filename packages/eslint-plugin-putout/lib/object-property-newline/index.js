import {types} from 'putout';
import {isCorrectLoc, getIndent} from '../common.js';

const {
    isVariableDeclarator,
    isAssignmentExpression,
    isTSTypeAliasDeclaration,
} = types;

export const category = 'destructuring';
export const report = () => 'Keep each property on separate line';

export const include = () => [
    `VariableDeclarator[init.type="ObjectExpression"]`,
    `AssignmentExpression[right.type="ObjectExpression"]`,
    `TSTypeAliasDeclaration[typeAnnotation.type="TSTypeLiteral"]`,
    `TSInterfaceDeclaration`,
];

export const filter = ({node}) => {
    const {loc, right} = node;
    
    if (isVariableDeclarator(node)) {
        const {init} = node;
        const {properties} = init;
        const {line} = loc.start;
        
        return !isCorrectLoc(line, properties);
    }
    
    if (isAssignmentExpression(node)) {
        const {properties} = right;
        const {line} = loc.start;
        
        return !isCorrectLoc(line, properties);
    }
    
    if (isTSTypeAliasDeclaration(node)) {
        const {members} = node.typeAnnotation;
        const {line} = loc.start;
        
        return !isCorrectLoc(line, members);
    }
    
    const {body} = node.body;
    const {line} = loc.start;
    
    return !isCorrectLoc(line, body);
};

export const fix = ({text, node, getText}) => {
    const indent = getIndent({
        node,
        getText,
    });
    
    let depth = 0;
    const newLine = () => `\n${indent}${'    '.repeat(depth)}`;
    
    return text
        .replace(/,\s*|{\s*|\s*}/g, (token) => {
            if (token.startsWith(','))
                return `,${newLine()}`;
            
            if (token.startsWith('{')) {
                ++depth;
                return `{${newLine()}`;
            }
            
            --depth;
            
            return `${newLine()}}`;
        })
        .replace(/\n(\s+)?\n/g, '\n');
};

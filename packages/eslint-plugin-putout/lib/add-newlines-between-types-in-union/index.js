import {types} from 'putout';
import {getIndent} from '../common.js';

const {isTSTypeAliasDeclaration} = types;

export const category = 'typescript';
export const report = () => 'Add newlines between types in union';

const regExp = /[^\n]\|\s[A-Za-z]/;

export const filter = ({text, node}) => {
    if (!isTSTypeAliasDeclaration(node.parent))
        return false;
    
    if (text.includes('\n'))
        return false;
    
    if (node.types.length <= 3)
        return false;
    
    return regExp.test(text);
};

export const fix = ({text, node, getText}) => {
    const indent = getIndent({
        node,
        getText,
    });
    
    const line = `\n${indent}    |`;
    
    return `${line} ${text.replace(/\s\|/g, line)}`;
};

export const include = () => [
    'TSUnionType',
];

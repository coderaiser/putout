import {getIndent} from '../common.js';

export const category = 'layout';
export const report = () => 'Add newlines between specifiers';

export const include = () => [
    'ExportNamedDeclaration',
];

export const fix = ({text, node, getText}) => {
    const indent = getIndent({
        node,
        getText,
    });
    
    const inner = `${indent}    `;
    
    return text
        .replace(/,\s+/g, `,\n${inner}`)
        .replace(/{\s*/, `{\n${inner}`)
        .replace(/\s*}/, `\n${indent}}`);
};

export const filter = ({text, node}) => {
    const regExp = /, +?[a-zA-Z]/g;
    
    if (node.specifiers.length < 4)
        return false;
    
    return regExp.test(text);
};

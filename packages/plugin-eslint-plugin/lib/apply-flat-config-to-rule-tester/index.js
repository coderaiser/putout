import {operator, types} from 'putout';

const {
    objectExpression,
    identifier,
    objectProperty,
} = types;

const {traverseProperties} = operator;

export const report = () => `Use FlatConfig in RuleTester`;

export const fix = (path) => {
    const {properties} = path.node;
    
    path.node.properties = [
        objectProperty(identifier('languageOptions'), objectExpression(properties)),
    ];
};

export const include = () => [
    'ObjectExpression',
];
export const filter = (path) => {
    const {parentPath} = path;
    
    if (!parentPath.isNewExpression())
        return false;
    
    const a = traverseProperties(path, 'languageOptions');
    
    return !a.length;
};

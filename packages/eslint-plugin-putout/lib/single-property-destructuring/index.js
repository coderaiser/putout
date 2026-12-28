import {operator, types} from 'putout';

const {
    isRestElement,
    isImportDeclaration,
} = types;

const NewLinesReg = /([\s,]+)?\n(\s+)?/g;
const AssignRegExp = /{\n?.*=.*\n?.*}/;

const {
    compare,
    createTypeChecker,
} = operator;

const isComputed = ({computed}) => computed;

const isSupportedProperty = createTypeChecker([
    ['-', isComputed],
    ['-: key -> !Identifier'],
    ['+: value -> Identifier'],
]);

export const category = 'destructuring';
export const report = () => 'Keep curly braces on one line when you have one destructuring property';

export const include = () => [
    'VariableDeclarator[id.type="ObjectPattern"][id.properties.length=1]',
    'ImportDeclaration[specifiers.length=1]',
];

const hasComments = ({node, getCommentsInside}) => getCommentsInside(node).length;
const isRenamedImport = ({node}) => isImportDeclaration(node) && !compare(node.specifiers[0].local, node.specifiers[0].imported);
const isMultilineImport = ({node, text}) => isImportDeclaration(node) && /import {\n/.test(text);
const hasAssignInParent = ({node, getText}) => AssignRegExp.test(getText(node.parent));
const isOneLineDeclaration = ({node, getText}) => !/(const|let|var) {\n/.test(getText(node.parent));

const hasSupportedProperty = ({node}) => {
    const [property] = node.id.properties;
    
    return isRestElement(property) || isSupportedProperty(property);
};

export const filter = createTypeChecker([
    ['-', hasComments],
    ['-', isRenamedImport],
    ['+', isMultilineImport],
    ['-', hasAssignInParent],
    ['-: node -> !VariableDeclarator'],
    ['-', isOneLineDeclaration],
    ['+', hasSupportedProperty],
]);

export const fix = ({text, node, getText}) => {
    if (isImportDeclaration(node))
        return text.replace(NewLinesReg, '');
    
    const {id} = node;
    const idText = getText(id);
    const [property] = id.properties;
    
    if (isRestElement(property)) {
        const {name} = property.argument;
        return text.replace(idText, `{...${name}}`);
    }
    
    const {key, value} = property;
    
    if (key.name === value.name)
        return text.replace(idText, `{${key.name}}`);
    
    return text.replace(idText, `{${key.name}: ${value.name}}`);
};

import {operator} from 'putout';

const {
    compare,
    compareAny,
    replaceWith,
    createTypeChecker,
} = operator;

export const report = () => `Use 'Number(node.value)' instead of 'Number(Boolean(node.value))': 'node.value' is boolean inside 'BooleanLiteral'`;

export const fix = (path) => {
    replaceWith(path, path.node.arguments[0]);
};

export const include = () => [
    'Boolean(__a)',
];

const isBooleanLiteralVisitor = createTypeChecker([
    ['-: -> !ObjectMethod'],
    ['+: node.key.name', '=', 'BooleanLiteral'],
]);

const getVisitor = (path) => path.findParent(isBooleanLiteralVisitor);

const isNotNumber = ({parentPath}) => !compare(parentPath, 'Number(__a)');
const isNoVisitor = (path) => !getVisitor(path);
const hasNoParam = (path) => !getVisitor(path).node.params.length;

const isValue = (path) => {
    const [{name}] = getVisitor(path).node.params;
    const argumentPath = path.get('arguments.0');
    
    return compareAny(argumentPath, [
        `${name}.value`,
        `${name}.node.value`,
    ]);
};

export const filter = createTypeChecker([
    ['-', isNotNumber],
    ['-', isNoVisitor],
    ['-', hasNoParam],
    ['+', isValue],
]);

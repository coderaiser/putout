import {types, operator} from 'putout';

const {
    jsxClosingFragment,
    jsxOpeningFragment,
    jsxFragment,
} = types;

const {
    replaceWith,
    createTypeChecker,
} = operator;

export const report = () => `Apply shorthand syntax for 'Fragment'`;

export const include = () => [
    'JSXOpeningElement',
];

export const fix = (path) => {
    const {parentPath} = path;
    const {children} = path.parentPath.node;
    
    replaceWith(parentPath, jsxFragment(jsxOpeningFragment(), jsxClosingFragment(), children));
};

export const filter = createTypeChecker([
    ['-: node.attributes.length -> +'],
    ['+: node.name.name', '=', 'Fragment'],
    ['-: node.name.object.name', '!=', 'React'],
    ['+: node.name.property.name', '=', 'Fragment'],
]);

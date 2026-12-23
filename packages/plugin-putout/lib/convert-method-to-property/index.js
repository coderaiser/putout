import {types, operator} from 'putout';

const {
    replaceWith,
    createTypeChecker,
} = operator;

const {objectProperty} = types;

export const report = () => 'Object Property should be used instead of Method';

export const include = () => [
    'ObjectMethod',
];

export const filter = createTypeChecker([
    ['-: node.params.0 -> !ObjectPattern'],
    ['+: node.params.0.properties.length', '=', 0],
]);

export const fix = (path) => {
    const keyPath = path.get('key');
    
    path.node.type = 'ArrowFunctionExpression';
    path.node.id = null;
    
    replaceWith(path, objectProperty(keyPath.node, path.node));
};

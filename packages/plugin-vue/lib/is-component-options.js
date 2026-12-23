import {operator} from 'putout';

const {createTypeChecker} = operator;

export const isComponentOptions = createTypeChecker([
    ['+: parentPath -> ExportDefaultDeclaration'],
    ['-: parentPath -> !CallExpression'],
    ['+: parentPath.node.callee.name', '=', 'defineComponent'],
]);

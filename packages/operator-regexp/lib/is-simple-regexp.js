import regexpTree from 'regexp-tree';
import {createTypeChecker} from '@putout/type-checker';

const notSimpleChar = createTypeChecker([
    ['+: type', '!=', 'Char'],
    ['+: kind', '!=', 'simple'],
]);

export const isSimpleRegExp = (regexp) => {
    let containsMoreThenSimpleChars = false;
    const ast = regexpTree.parse(regexp);
    
    if (ast.body.type !== 'Alternative')
        return false;
    
    regexpTree.traverse(ast, {
        RegExp({node}) {
            const {expressions} = node.body;
            containsMoreThenSimpleChars = Boolean(expressions.find(notSimpleChar));
        },
    });
    
    return !containsMoreThenSimpleChars;
};

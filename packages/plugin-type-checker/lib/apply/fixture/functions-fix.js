const isSign = (a) => a === '+';

const isFoo = createTypeChecker([
    ['-: node.value -> !', isSign],
    ['-: node.computed -> +'],
    ['-: node.elements.length', '>', 2],
    ['+', isFunction],
    ['-: node.key ->', isSign],
    ['+: node.id -> StringLiteral'],
]);

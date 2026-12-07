const isMethod = createChecker([
    ['-: -> !ObjectExpression'],
    ['+ -> +'],
]);

const list = [
    ['-: -> !ObjectExpression'],
    ['+ -> +'],
];

const isMember = a.createTypeChecker([
    ['-: -> !A'],
    ['+ -> +'],
]);

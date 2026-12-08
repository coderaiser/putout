export const filter = createTypeChecker([
    '-: node.declaration -> +',
    '-: node.specifiers.length -> +',
    '+: -> +',
]);

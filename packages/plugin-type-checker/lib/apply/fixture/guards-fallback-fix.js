const isMatch = createTypeChecker([
    '-: node.a -> +',
    '-: node.b -> -',
    '-: node.c -> -',
    '+: -> +',
]);

export function traverseB(path) {
    if (!isMatch(path))
        return;
    
    path.remove();
}

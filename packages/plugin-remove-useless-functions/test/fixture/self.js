const isA = createTypeChecker([
    ['+', 'Identifier'],
    ['+: left', (node) => isA(node)],
]);

let isB = createTypeChecker([
    ['+: left', (...args) => isB(...args)],
]);

var isC = createTypeChecker([
    [
        '+: left',
        (...args) => {
            isC(...args);
        },
    ],
]);

const isD = createTypeChecker([
    [
        '+: left',
        async (a, b) => {
            return await isD(a, b);
        },
    ],
]);

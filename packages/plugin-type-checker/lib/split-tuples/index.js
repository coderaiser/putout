export const report = () => `Split tuples`;

export const replace = () => ({
    'createTypeChecker([[__a][__b]])': 'createTypeChecker([[__a], [__b]])',
});

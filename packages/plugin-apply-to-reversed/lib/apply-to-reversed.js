export const report = () => `Use 'toReversed()' instead of '...reverse()'`;

export const replace = () => ({
    '[...__a].reverse()': '__a.toReversed()',
});

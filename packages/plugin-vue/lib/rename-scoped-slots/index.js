export const report = () => `Use "this.$slots" instead of "this.$scopedSlots"`;

export const replace = () => ({
    'this.$scopedSlots': 'this.$slots',
});

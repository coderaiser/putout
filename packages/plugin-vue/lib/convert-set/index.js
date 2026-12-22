export const report = () => `Use "a[b] = c" instead of "set()"`;

export const replace = () => ({
    'Vue.set(__a, __b, __c)': '__a[__b] = __c',
    'this.$set(__a, __b, __c)': '__a[__b] = __c',
});

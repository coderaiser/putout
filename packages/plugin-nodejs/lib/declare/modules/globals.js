export default {
    require: {
        esm: 'const require = createRequire(import.meta.url)',
    },
    __filename: {
        esm: `const __filename = import.meta.filename`,
    },
    __dirname: {
        esm: `const __dirname = import.meta.dirname`,
    },
};

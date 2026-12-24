import stylistic from '@stylistic/eslint-plugin';
import react from 'eslint-plugin-react';

export const jsx = {
    name: 'putout: jsx',
    rules: {
        '@stylistic/no-extra-parens': 'off',
    },
    plugins: {
        react,
        '@stylistic': stylistic,
    },
    settings: {
        react: {
            version: 'latest',
        },
    },
};

export default [{
    files: ['**/*.jsx'],
    ...jsx,
}];

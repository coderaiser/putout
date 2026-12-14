import {safeAlign} from 'eslint-plugin-putout';
import {matchToFlat} from '@putout/eslint-flat';
import {defineConfig} from 'eslint/config';

export const match = {
    '**/bin/putout.js': {
        'n/hashbang': 'off',
    },
    '**/scripts/**': {
        'n/hashbang': 'off',
    },
};

export default defineConfig([
    safeAlign,
    matchToFlat(match), {
        ignores: ['**/fixture'],
    }, {
        rules: {
            'n/no-unsupported-features/node-builtins': 'off',
        },
    },
]);

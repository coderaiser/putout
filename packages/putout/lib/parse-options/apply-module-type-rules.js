import {mergeOptions} from './merge-options.js';

const {assign} = Object;

export default ({type}, options) => {
    const config = type === 'module' ? esm() : commonjs();
    assign(options, mergeOptions(options, config));
};

const commonjs = () => ({
    match: {
        '*.{js,ts}': {
            'nodejs/convert-esm-to-commonjs': 'on',
            'nodejs/add-missing-strict-mode': 'on',
            'nodejs/remove-useless-strict-mode': 'off',
            'nodejs/convert-meta-dirname-to-dirname': 'on',
            'nodejs/convert-url-to-dirname': 'on',
        },
        '.eslintrc.json': {
            'eslint': 'on',
            'eslint/convert-require-to-import': 'off',
        },
    },
});

const esm = () => ({
    match: {
        '*.{js,ts}': {
            'nodejs/convert-commonjs-to-esm': 'on',
            'nodejs/add-missing-strict-mode': 'off',
            'nodejs/remove-useless-strict-mode': 'on',
            'nodejs/apply-import-meta-dirname': 'on',
            'nodejs/convert-dirname-to-meta-dirname': 'on',
        },
        '.eslintrc.json': {
            'eslint': 'on',
            'eslint/convert-require-to-import': 'on',
        },
    },
});

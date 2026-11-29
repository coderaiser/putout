import {rspack} from '@rspack/core';
import path from 'node:path';

export default {
    entry: './client/index.js',
    plugins: [new rspack.DefinePlugin({
            global: 'globalThis',
        })],
};

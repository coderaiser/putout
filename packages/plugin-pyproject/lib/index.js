import * as setVersion from './set-version/index.js';
import * as addDependency from './add-dependency/index.js';
import * as updateDependency from './update-dependency/index.js';
import * as removeDependency from './remove-dependency/index.js';
import * as getValue from './get-value/index.js';

export const rules = {
    'set-version': ['off', setVersion],
    'add-dependency': ['off', addDependency],
    'update-dependency': ['off', updateDependency],
    'remove-dependency': ['off', removeDependency],
    'get-value': ['off', getValue],
};

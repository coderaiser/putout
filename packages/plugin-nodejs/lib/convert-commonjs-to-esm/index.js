import * as exports from './exports/index.js';
import * as declareDirname from './declare-dirname/index.js';
import * as declareFilename from './declare-filename/index.js';
import * as declareRequire from './declare-require/index.js';
import * as require from './require/index.js';

export const rules = {
    exports,
    'declare-dirname': declareDirname,
    'declare-filename': declareFilename,
    'declare-require': declareRequire,
    require,
};

import * as removeUselessExportsAssign from './remove-useless-exports-assign/index.js';
import * as applyInherit from './apply-inherit/index.js';
import * as convertUrlParseToNewUrl from './convert-url-parse-to-new-url/index.js';
import * as convertDefaultExportToDefault from './convert-default-export-to-default/index.js';
import * as applyStyleText from './apply-style-text/index.js';
import * as removeTopLevelProcessExit from './remove-top-level-process-exit/index.js';
import * as applyPrivatelyRequiredFile from './apply-privately-required-file/index.js';
import * as convertBufferToBufferAlloc from './convert-buffer-to-buffer-alloc/index.js';
import * as convertFsPromises from './convert-fs-promises/index.js';
import * as convertPromisifyToFsPromises from './convert-promisify-to-fs-promises/index.js';
import * as convertTopLevelReturn from './convert-top-level-return/index.js';
import * as declare from './declare/index.js';
import * as declareTimers from './declare-timers/index.js';
import * as declareAfterRequire from './declare-after-require/index.js';
import * as removeProcessExit from './remove-process-exit/index.js';
import * as addNodePrefix from './add-node-prefix/index.js';
import * as convertExportsToModuleExports from './convert-exports-to-module-exports/index.js';
import * as convertEsmToCommonjs from './convert-esm-to-commonjs/index.js';
import * as convertCommonjsToEsm from './convert-commonjs-to-esm/index.js';
import * as cjsFile from './cjs-file/index.js';
import * as mjsFile from './mjs-file/index.js';
import * as renameFileCjsToJs from './rename-file-cjs-to-js/index.js';
import * as renameFileMjsToJs from './rename-file-mjs-to-js/index.js';
import * as strictMode from './strict-mode/index.js';
import * as removeUselessPromisify from './remove-useless-promisify/index.js';
import * as groupRequireById from './group-require-by-id/index.js';
import * as applyAwaitToSetTimeout from './apply-await-to-set-timeout/index.js';
import * as applyImportMeta from './apply-import-meta/index.js';

export const rules = {
    'convert-buffer-to-buffer-alloc': convertBufferToBufferAlloc,
    'convert-fs-promises': convertFsPromises,
    'convert-promisify-to-fs-promises': convertPromisifyToFsPromises,
    'convert-top-level-return': convertTopLevelReturn,
    declare,
    'declare-timers': declareTimers,
    'declare-after-require': declareAfterRequire,
    'remove-process-exit': removeProcessExit,
    'add-node-prefix': addNodePrefix,
    'convert-exports-to-module-exports': convertExportsToModuleExports,
    
    'apply-import-meta': applyImportMeta,
    'apply-privately-required-file': ['off', applyPrivatelyRequiredFile],
    'convert-esm-to-commonjs': ['off', convertEsmToCommonjs],
    'convert-commonjs-to-esm/exports': ['off', convertCommonjsToEsm.rules.exports],
    'convert-commonjs-to-esm/declare-filename': ['off', convertCommonjsToEsm.rules['declare-filename']],
    'convert-commonjs-to-esm/declare-dirname': ['off', convertCommonjsToEsm.rules['declare-dirname']],
    'convert-commonjs-to-esm/declare-require': ['off', convertCommonjsToEsm.rules['declare-require']],
    'convert-commonjs-to-esm/require': ['off', convertCommonjsToEsm.rules.require],
    
    'cjs-file': ['off', cjsFile],
    'mjs-file': ['off', mjsFile],
    
    'rename-file-cjs-to-js': ['off', renameFileCjsToJs],
    'rename-file-mjs-to-js': ['off', renameFileMjsToJs],
    
    'add-missing-strict-mode': strictMode.rules['add-missing'],
    'remove-useless-strict-mode': strictMode.rules['remove-useless'],
    'remove-illegal-strict-mode': strictMode.rules['remove-illegal'],
    'remove-useless-promisify': removeUselessPromisify,
    'group-require-by-id': groupRequireById,
    'remove-top-level-process-exit': removeTopLevelProcessExit,
    'apply-style-text': applyStyleText,
    'apply-await-to-set-timeout': applyAwaitToSetTimeout,
    'convert-default-export-to-default': convertDefaultExportToDefault,
    'convert-url-parse-to-new-url': convertUrlParseToNewUrl,
    'apply-inherit': applyInherit,
    'remove-useless-exports-assign': removeUselessExportsAssign,
};

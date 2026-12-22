import * as applyDefineAsyncComponent from './apply-define-async-component/index.js';
import * as convertSet from './convert-set/index.js';
import * as convertToPseudoClass from './convert-to-pseudo-class/index.js';
import * as convertTransitionClasses from './convert-transition-classes/index.js';
import * as declare from './declare/index.js';
import * as removeCompilerImports from './remove-compiler-imports/index.js';
import * as renameDestroyHooks from './rename-destroy-hooks/index.js';
import * as renameScopedSlots from './rename-scoped-slots/index.js';

export const rules = {
    'apply-define-async-component': applyDefineAsyncComponent,
    'convert-set': convertSet,
    'convert-to-pseudo-class': convertToPseudoClass,
    'convert-transition-classes': convertTransitionClasses,
    declare,
    'remove-compiler-imports': removeCompilerImports,
    'rename-destroy-hooks': renameDestroyHooks,
    'rename-scoped-slots': renameScopedSlots,
};

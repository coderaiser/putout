import * as removeUselessWithFromTyposStep from './remove-useless-with-from-typos-step/index.js';
import * as removeEmptyNeeds from './remove-empty-needs/index.js';
import * as setContentsPermissions from './set-contents-permissions/index.js';
import * as addLintAi from './add-lint-ai/index.js';
import * as addMadrunInit from './add-madrun-init/index.js';
import * as convertTyposToTyposAi from './convert-typos-to-typos-ai/index.js';
import * as setMessageOfCommitFixes from './set-message-of-commit-fixes/index.js';
import * as insertRust from './insert-rust/index.js';
import * as convertNpmToBun from './convert-npm-to-bun/index.js';
import * as installBun from './install-bun/index.js';
import * as setNodeVersions from './set-node-versions/index.js';
import * as updateActions from './update-actions/index.js';
import * as addContinueOnErrorToAddAndCommit from './add-continue-on-error-to-add-and-commit/index.js';
import * as addContinueOnErrorToCoveralls from './add-continue-on-error-to-coveralls/index.js';

export const rules = {
    'add-continue-on-error-to-coveralls': addContinueOnErrorToCoveralls,
    'add-continue-on-error-to-add-and-commit': addContinueOnErrorToAddAndCommit,
    'update-actions': updateActions,
    'set-node-versions': setNodeVersions,
    'install-bun': installBun,
    'convert-npm-to-bun': convertNpmToBun,
    'insert-rust': insertRust,
    'set-message-of-commit-fixes': setMessageOfCommitFixes,
    'convert-typos-to-typos-ai': convertTyposToTyposAi,
    'add-madrun-init': addMadrunInit,
    'add-lint-ai': addLintAi,
    'set-contents-permissions': setContentsPermissions,
    'remove-empty-needs': removeEmptyNeeds,
    'remove-useless-with-from-typos-step': removeUselessWithFromTyposStep,
};

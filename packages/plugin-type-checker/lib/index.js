import * as shortenImport from './shorten-import/index.js';
import * as splitTuples from './split-tuples/index.js';
import * as applyBooleanOperator from './apply-boolean-operator/index.js';
import * as addMissingArrow from './add-missing-arrow/index.js';
import * as removeUselessArrow from './remove-useless-arrow/index.js';
import * as removeUselessPath from './remove-useless-path/index.js';
import * as reverseComparison from './reverse-comparison/index.js';
import * as removeUselessNot from './remove-useless-not/index.js';
import * as removeUselessColon from './remove-useless-colon/index.js';
import * as addMissingColon from './add-missing-colon/index.js';
import * as mergeTuples from './merge-tuples/index.js';
import * as checkIfSuccessPossible from './check-if-success-possible/index.js';
import * as removeUselessTuples from './remove-useless-tuples/index.js';
import * as addMissingTuples from './add-missing-tuples/index.js';
import * as checkTypePassed from './check-type-passed/index.js';
import * as removeUselessSpaces from './remove-useless-spaces/index.js';
import * as addMissingSpaces from './add-missing-spaces/index.js';
import * as removeTrailingSpaces from './remove-trailing-spaces/index.js';
import * as removeUselessSuccess from './remove-useless-success/index.js';
import * as convertArrowToChecker from './convert-arrow-to-checker/index.js';
import * as apply from './apply/index.js';

export const rules = {
    'remove-useless-success': removeUselessSuccess,
    'remove-trailing-spaces': removeTrailingSpaces,
    'add-missing-spaces': addMissingSpaces,
    'remove-useless-spaces': removeUselessSpaces,
    'check-type-passed': checkTypePassed,
    'add-missing-tuples': addMissingTuples,
    'remove-useless-tuples': removeUselessTuples,
    'check-if-success-possible': checkIfSuccessPossible,
    'merge-tuples': mergeTuples,
    'add-missing-colon': addMissingColon,
    'remove-useless-colon': removeUselessColon,
    'remove-useless-not': removeUselessNot,
    'reverse-comparison': reverseComparison,
    'remove-useless-path': removeUselessPath,
    'remove-useless-arrow': removeUselessArrow,
    'add-missing-arrow': addMissingArrow,
    'apply-boolean-operator': applyBooleanOperator,
    'convert-arrow-to-checker': convertArrowToChecker,
    apply,
    'split-tuples': splitTuples,
    'shorten-import': shortenImport,
};

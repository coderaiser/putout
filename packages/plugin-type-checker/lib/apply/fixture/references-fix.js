import {isImported} from './is.js';

function isHoistedReference(path) {
    return true;
}

export const isAny = createTypeChecker([
    ['-: node.computed', '=', true],
    ['+', isImported],
    ['+', isHoistedReference],
]);

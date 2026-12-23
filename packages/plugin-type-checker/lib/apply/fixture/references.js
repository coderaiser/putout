import {isImported} from './is.js';

function isHoistedReference(path) {
    return true;
}

export const isAny = (path) => {
    if (path.node.computed === true)
        return false;
    
    return isImported(path) || isHoistedReference(path);
};

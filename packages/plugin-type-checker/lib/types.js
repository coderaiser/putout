import {types} from 'putout';

const TYPES_EXISTS = new Set([
    'CommentBlock',
    '+',
    '-',
]);

export function isTypeExists(type) {
    if (types.VISITOR_KEYS[type])
        return true;
    
    return TYPES_EXISTS.has(type);
}

import {createChecker, extendChecker} from 'happy-checker';
import {equal, call} from './comparators.js';

export const createTypeChecker = extendChecker(createChecker, {
    equal,
    call,
});

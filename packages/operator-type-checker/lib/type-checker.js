import {createTypeChecker as _createTypeChecker} from '@putout/type-checker';
import {extendChecker} from 'happy-checker';

export const createTypeChecker = extendChecker(_createTypeChecker, {
    instrumentName: 'PUTOUT_INSTRUMENT',
});

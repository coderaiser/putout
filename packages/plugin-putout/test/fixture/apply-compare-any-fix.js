import {operator} from 'putout';

const {compareAny} = operator;
const isValue = (path) => compareAny(path, [
    'const __a = __b',
    'let __a = __b',
]);

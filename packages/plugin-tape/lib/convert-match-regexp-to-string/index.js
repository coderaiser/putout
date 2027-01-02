import {operator} from 'putout';

const {
    isSimpleRegExp,
    createTypeChecker,
} = operator;

const SPECIAL_CHARS = [
    '.',
    '*',
    '+',
    '?',
    '$',
    '|',
    '{',
    '\\',
];

const changesMeaningAsString = ({pattern}) => {
    for (const char of SPECIAL_CHARS) {
        if (pattern.includes(`\\${char}`))
            return true;
    }
    
    return false;
};

const isSimplePattern = ({pattern}) => isSimpleRegExp(RegExp(pattern));

const isSupportedRegExp = createTypeChecker([
    ['-: flags.length', '>', 0],
    ['-', changesMeaningAsString],
    ['+', isSimplePattern],
]);

const toString = ({pattern}) => {
    const value = pattern
        .replaceAll(/\\(.)/g, '$1')
        .replaceAll(`'`, `\\'`);
    
    return `'${value}'`;
};

const checkRegExp = ({__b}) => isSupportedRegExp(__b);
const checkStr = ({__b}) => isSimpleRegExp(RegExp(__b.value));

export const report = () => 't.match should be used with string pattern';

export const match = () => ({
    't.match(__a, RegExp(__b))': checkStr,
    't.match(__a, RegExp(__b), __c)': checkStr,
    't.match(__a, /__b/)': checkRegExp,
    't.match(__a, /__b/, __c)': checkRegExp,
    't.notMatch(__a, RegExp(__b))': checkStr,
    't.notMatch(__a, RegExp(__b), __c)': checkStr,
    't.notMatch(__a, /__b/)': checkRegExp,
    't.notMatch(__a, /__b/, __c)': checkRegExp,
});

export const replace = () => ({
    't.match(__a, RegExp(__b))': 't.match(__a, __b)',
    't.match(__a, RegExp(__b), __c)': 't.match(__a, __b, __c)',
    't.match(__a, /__b/)': ({__b}) => `t.match(__a, ${toString(__b)})`,
    't.match(__a, /__b/, __c)': ({__b}) => `t.match(__a, ${toString(__b)}, __c)`,
    't.notMatch(__a, RegExp(__b))': 't.notMatch(__a, __b)',
    't.notMatch(__a, RegExp(__b), __c)': 't.notMatch(__a, __b, __c)',
    't.notMatch(__a, /__b/)': ({__b}) => `t.notMatch(__a, ${toString(__b)})`,
    't.notMatch(__a, /__b/, __c)': ({__b}) => `t.notMatch(__a, ${toString(__b)}, __c)`,
});

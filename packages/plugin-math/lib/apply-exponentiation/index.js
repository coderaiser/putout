import {operator} from 'putout';

const {contains} = operator;

const SIDE_EFFECTS = [
    '__(__args)',
    '__++',
    '__--',
    '++__',
    '--__',
];

export const report = () => `Use operator '**' instead of 'Math.pow()'`;

export const match = () => ({
    '__a * __a': (vars, path) => !contains(path, SIDE_EFFECTS),
});

export const replace = () => ({
    'Math.pow(__a, __b)': '__a ** __b',
    '__a * __a': '__a ** 2',
});

import {types} from 'putout';

const {isIdentifier} = types;

export const report = () => `"run" should be called instead of "series"`;

export const include = () => [
    'CallExpression',
];
export const filter = (path) => {
    return isIdentifier(path.node.callee, {
        name: 'series',
    });
};
export const fix = (path) => {
    path.node.callee.name = 'run';
};

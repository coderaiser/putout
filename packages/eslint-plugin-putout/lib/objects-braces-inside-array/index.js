import {types} from 'putout';

const {isObjectExpression} = types;

export const category = 'destructuring';
export const report = () => 'Keep braces on the same line with brackets';

export const include = () => [
    'ArrayExpression',
];

const badStart = /^\[\n(\s+)?{/;
const badEndReg = /^(?![^\n]*\/\/)([^\n]*)},?\n\s*]/m;
const badNewlineEnd = /^(?![^\n]*\/\/)([^\n]*)\n]/m;
const badMiddle = /^(?![^\n]*\/\/)([^\n]*)},\n\s*{/m;

export const filter = ({node, text}) => {
    const {elements} = node;
    
    for (const element of elements) {
        if (!isObjectExpression(element))
            return false;
    }
    
    const isStart = badStart.test(text);
    const isEnd = badEndReg.test(text);
    const isBadMiddle = badMiddle.test(text);
    
    return isStart || isEnd || isBadMiddle;
};

export const fix = ({text}) => {
    return text
        .replace('[\n', '[')
        .replace(/\[\s+{/, '[{')
        .replace(badNewlineEnd, '$1]')
        .replace(RegExp(badMiddle, 'gm'), '$1}, {')
        .replace(badEndReg, '$1}]');
};

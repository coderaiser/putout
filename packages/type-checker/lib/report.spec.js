import {stripVTControlCharacters} from 'node:util';
import {montag} from 'montag';
import {types} from '@putout/babel';
import {test} from 'supertape';
import {report} from './report.js';

const {isObjectExpression} = types;
const trim = (a) => a.trim();

const strip = (a) => stripVTControlCharacters(a)
    .split('\n')
    .map(trim)
    .filter(Boolean)
    .join('\n');

test('@putout/type-checker: report: empty', (t) => {
    const coverage = new Map();
    const result = report(coverage);
    const expected = [0, '# 🌴 Checkers Covered'];
    
    t.deepEqual(result, expected);
    t.end();
});

test('@putout/type-checker: report: count', (t) => {
    const coverage = new Map();
    const covered = new Set();
    const location = 'hello:10:20';
    const typeNames = ['+: -> ObjectExpression'];
    
    coverage.set(location, {
        covered,
        typeNames,
    });
    const [count] = report(coverage);
    
    t.equal(count, 1);
    t.end();
});

test('@putout/type-checker: report: location', (t) => {
    const coverage = new Map();
    const covered = new Set();
    const location = 'hello:10:20';
    const typeNames = ['+: -> ObjectExpression'];
    
    coverage.set(location, {
        covered,
        typeNames,
    });
    const [, result] = report(coverage);
    
    const expected = montag`
        🧨 Uncovered Checkers found at index: 1
        1 | +: -> ObjectExpression
        hello:10:21:
    `;
    
    t.equal(strip(result), expected);
    t.end();
});

test('@putout/type-checker: report: typeName: tuple', (t) => {
    const coverage = new Map();
    const covered = new Set();
    const location = 'hello:10:20';
    
    const typeNames = [
        ['+: -> !', isObjectExpression],
    ];
    
    coverage.set(location, {
        covered,
        typeNames,
    });
    const [, result] = report(coverage);
    
    const expected = montag`
        🧨 Uncovered Checkers found at index: 1
        1 | ['+: -> !', isObjectExpression]
        hello:10:21:
    `;
    
    t.equal(strip(result), expected);
    t.end();
});

test('@putout/type-checker: report: typeName: tuple: no name', (t) => {
    const coverage = new Map();
    const covered = new Set();
    const location = 'hello:10:20';
    const createIsString = (a) => () => typeof a === 'string';
    
    const typeNames = [
        ['+: -> !', createIsString()],
    ];
    
    coverage.set(location, {
        covered,
        typeNames,
    });
    const [, result] = report(coverage);
    
    const expected = montag`
        🧨 Uncovered Checkers found at index: 1
        1 | ['+: -> !', () => typeof a === 'string']
        hello:10:21:
    `;
    
    t.equal(strip(result), expected);
    t.end();
});

test('@putout/type-checker: report: typeName: tuple: comparison', (t) => {
    const coverage = new Map();
    const covered = new Set();
    const location = 'hello:10:20';
    
    const typeNames = [
        ['+: length -> !', '=', 3],
    ];
    
    coverage.set(location, {
        covered,
        typeNames,
    });
    const [, result] = report(coverage);
    
    const expected = montag`
        🧨 Uncovered Checkers found at index: 1
        1 | ['+: length -> !', '=', 3]
        hello:10:21:
    `;
    
    t.equal(strip(result), expected);
    t.end();
});

test('@putout/type-checker: report: typeName: fn', (t) => {
    const coverage = new Map();
    const covered = new Set();
    const location = 'hello:10:20';
    const typeNames = [isObjectExpression];
    
    coverage.set(location, {
        covered,
        typeNames,
    });
    const [, result] = report(coverage);
    
    const expected = montag`
        🧨 Uncovered Checkers found at index: 1
        1 | isObjectExpression
        hello:10:21:
    `;
    
    t.equal(strip(result), expected);
    t.end();
});

test('@putout/type-checker: report: typeName: tuple: string', (t) => {
    const coverage = new Map();
    const covered = new Set();
    const location = 'hello:10:20';
    
    const typeNames = [
        ['+: -> isObjectExpression'],
    ];
    
    coverage.set(location, {
        covered,
        typeNames,
    });
    const [, result] = report(coverage);
    
    const expected = montag`
        🧨 Uncovered Checkers found at index: 1
        1 | +: -> isObjectExpression
        hello:10:21:
    `;
    
    t.equal(strip(result), expected);
    t.end();
});

test('@putout/type-checker: report: all covered', (t) => {
    const coverage = new Map();
    const covered = new Set([0]);
    const location = 'hello:10:20';
    const typeNames = ['+: -> ObjectExpression'];
    
    coverage.set(location, {
        covered,
        typeNames,
    });
    
    const result = report(coverage);
    const expected = [0, '# 🌴 Checkers Covered'];
    
    t.deepEqual(result, expected);
    t.end();
});

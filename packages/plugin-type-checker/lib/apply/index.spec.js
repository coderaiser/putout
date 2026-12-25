import {createTest} from '@putout/test';
import * as declareBeforeReference from '@putout/plugin-declare-before-reference';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['apply', plugin],
    ],
});

test('type-checker: apply: report: chain', (t) => {
    t.report('chain', `Apply type checker to 'isFoo'`);
    t.end();
});

test('type-checker: apply: transform: chain', (t) => {
    t.transform('chain');
    t.end();
});

test('type-checker: apply: transform: function', (t) => {
    t.transform('function');
    t.end();
});

test('type-checker: apply: transform: functions', (t) => {
    t.transform('functions');
    t.end();
});

test('type-checker: apply: transform: conditions', (t) => {
    t.transform('conditions');
    t.end();
});

test('type-checker: apply: no report: skipped', (t) => {
    t.noReport('skipped');
    t.end();
});

test('type-checker: apply: transform: aliases', (t) => {
    t.transform('aliases');
    t.end();
});

test('type-checker: apply: transform: truthy', (t) => {
    t.transform('truthy');
    t.end();
});

test('type-checker: apply: transform: path-name', (t) => {
    t.transform('path-name');
    t.end();
});

test('type-checker: apply: transform: references', (t) => {
    t.transform('references');
    t.end();
});

const testWithDeclare = createTest(import.meta.url, {
    plugins: [
        ['apply', plugin],
        ['declare-before-reference', declareBeforeReference],
    ],
});

testWithDeclare('type-checker: apply: transform: declare-before-reference keeps order', (t) => {
    t.transform('declared-before');
    t.end();
});

const removeLoc = {
    report: () => 'Remove loc',
    fix: (path) => {
        delete path.node.loc;
    },
    traverse: ({push}) => ({
        FunctionDeclaration(path) {
            if (path.node.loc)
                push(path);
        },
    }),
};

const testWithoutLoc = createTest(import.meta.url, {
    plugins: [
        ['remove-loc', removeLoc],
        ['apply', plugin],
    ],
});

testWithoutLoc('type-checker: apply: transform: no loc', (t) => {
    t.transform('no-loc');
    t.end();
});

test('type-checker: apply: transform: guards', (t) => {
    t.transform('guards');
    t.end();
});

test('type-checker: apply: transform: guards: guards-last', (t) => {
    t.transform('guards-last');
    t.end();
});

test('type-checker: apply: no report: guards: guards-skipped', (t) => {
    t.noReport('guards-skipped');
    t.end();
});

test('type-checker: apply: no report: guards: guards-declared', (t) => {
    t.noReport('guards-declared');
    t.end();
});

test('type-checker: apply: transform: guards: guards-fallback', (t) => {
    t.transform('guards-fallback');
    t.end();
});

testWithoutLoc('type-checker: apply: transform: guards: no loc', (t) => {
    t.transform('guards-no-loc');
    t.end();
});

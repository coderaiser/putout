import test from 'supertape';
import {
    isSameName,
    updateRequirement,
    createRequirement,
} from './index.js';

test('plugin-pyproject: requirement: isSameName', (t) => {
    const result = isSameName('libcst>=1.9', 'libcst');
    
    t.ok(result);
    t.end();
});

test('plugin-pyproject: requirement: isSameName: normalize', (t) => {
    const result = isSameName('Typing_Extensions>=4.4', 'typing-extensions');
    
    t.ok(result);
    t.end();
});

test('plugin-pyproject: requirement: isSameName: extras', (t) => {
    const result = isSameName('textual[syntax]>=8', 'textual');
    
    t.ok(result);
    t.end();
});

test('plugin-pyproject: requirement: isSameName: not same', (t) => {
    const result = isSameName('libcst>=1.9', 'ruff');
    
    t.notOk(result);
    t.end();
});

test('plugin-pyproject: requirement: updateRequirement: keep operator', (t) => {
    const result = updateRequirement('libcst~=1.9', '1.10');
    
    t.equal(result, 'libcst~=1.10');
    t.end();
});

test('plugin-pyproject: requirement: updateRequirement: no version', (t) => {
    const result = updateRequirement('libcst', '1.10');
    
    t.equal(result, 'libcst>=1.10');
    t.end();
});

test('plugin-pyproject: requirement: updateRequirement: exact', (t) => {
    const result = updateRequirement('libcst>=1.9', '1.10', {
        exact: true,
    });
    
    t.equal(result, 'libcst==1.10');
    t.end();
});

test('plugin-pyproject: requirement: updateRequirement: marker', (t) => {
    const result = updateRequirement(`colorama>=0.4; sys_platform == 'win32'`, '0.5');
    
    t.equal(result, `colorama>=0.5; sys_platform == 'win32'`);
    t.end();
});

test('plugin-pyproject: requirement: updateRequirement: extras', (t) => {
    const result = updateRequirement('textual[syntax]>=8', '9');
    
    t.equal(result, 'textual[syntax]>=9');
    t.end();
});

test('plugin-pyproject: requirement: createRequirement', (t) => {
    const result = createRequirement('libcst', '1.9');
    
    t.equal(result, 'libcst>=1.9');
    t.end();
});

test('plugin-pyproject: requirement: createRequirement: exact', (t) => {
    const result = createRequirement('libcst', '1.9', {
        exact: true,
    });
    
    t.equal(result, 'libcst==1.9');
    t.end();
});

test('plugin-pyproject: requirement: createRequirement: no version', (t) => {
    const result = createRequirement('libcst');
    
    t.equal(result, 'libcst');
    t.end();
});

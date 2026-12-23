import {
    parse,
    operator,
    print,
} from 'putout';
import {test} from 'supertape';
import {getPathAfterRequires} from './get-path-after-requires.js';

const {traverse} = operator;

test('operate: getPathAfterRequires', (t) => {
    const ast = parse(`
        const a = require('a');
        const x = 'hello';
    `);
    
    traverse(ast, {
        Program: (path) => {
            const pathRequires = getPathAfterRequires(path.get('body'));
            pathRequires.remove();
        },
    });
    
    const result = print(ast);
    const expected = `const a = require('a');\n`;
    
    t.equal(result, expected);
    t.end();
});

test('operate: getPathAfterRequires: not var', (t) => {
    const ast = parse(`
        const a = require('a');
        fn();
    `);
    
    traverse(ast, {
        Program: (path) => {
            const pathRequires = getPathAfterRequires(path.get('body'));
            pathRequires.remove();
        },
    });
    
    const result = print(ast);
    const expected = `const a = require('a');\n`;
    
    t.equal(result, expected);
    t.end();
});

test('operate: getPathAfterRequires: not require', (t) => {
    const ast = parse(`
        const a = require('a');
        const x = fn('hello');
    `);
    
    traverse(ast, {
        Program: (path) => {
            const pathRequires = getPathAfterRequires(path.get('body'));
            pathRequires.remove();
        },
    });
    
    const result = print(ast);
    const expected = `const a = require('a');\n`;
    
    t.equal(result, expected);
    t.end();
});

test('operate: getPathAfterRequires: body', (t) => {
    const ast = parse(`
        const a = require('a');
    `);
    
    traverse(ast, {
        Program: (path) => {
            const pathRequires = getPathAfterRequires(path.get('body'));
            pathRequires.remove();
        },
    });
    
    const result = print(ast);
    const expected = '\n';
    
    t.equal(result, expected);
    t.end();
});

test('operate: getPathAfterRequires: member callee', (t) => {
    const ast = parse(`
        const a = require('a');
        const b = x.y();
    `);
    
    traverse(ast, {
        Program: (path) => {
            const pathRequires = getPathAfterRequires(path.get('body'));
            pathRequires.remove();
        },
    });
    
    const result = print(ast);
    const expected = `const a = require('a');\n`;
    
    t.equal(result, expected);
    t.end();
});

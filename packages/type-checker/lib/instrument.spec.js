import {test, stub} from 'supertape';
import {createTypeChecker} from './type-checker.js';
import {getCoverage, instrument} from './instrument.js';

const createError = (file) => () => ({
    stack: `Error\n    at ${file}:1:1`,
});

test('@putout/type-checker: instrument: getCoverage', (t) => {
    const hasFnBody = ({node}) => node.body.body.length;
    const isInsideExportDefaultWithBody = createTypeChecker([
        ['+', hasFnBody],
    ]);
    
    const path = {
        type: 'FunctionDeclaration',
        node: {
            body: {
                body: [1],
            },
        },
    };
    
    isInsideExportDefaultWithBody(path);
    
    const coverage = getCoverage();
    
    t.ok(coverage instanceof Map);
    t.end();
});

test('@putout/type-checker: instrument', (t) => {
    const typeNames = [
        '+: -> StringLiteral',
    ];
    
    const fn = stub().returns([1, true]);
    const coverage = new Map();
    
    const check = instrument(typeNames, fn, {
        coverage,
        env: {
            TYPE_CHECK: '1',
        },
        stackIndex: 1,
        createError: createError('file:///app/lib/heading.js'),
    });
    
    const path = {};
    
    check(path);
    
    t.equal(coverage.size, 1);
    t.end();
});

test('@putout/type-checker: instrument: stackIndex: wrapper frame is shared by default', (t) => {
    const typeNames = [
        '+: -> StringLiteral',
    ];
    
    const fn = stub().returns([1, true]);
    const coverage = new Map();
    
    const env = {
        TYPE_CHECK: '1',
    };
    
    const create = (overrides) => instrument(typeNames, fn, {
        coverage,
        env,
        ...overrides,
    });
    
    const wrapper = (stackIndex) => create({
        stackIndex,
    });
    
    wrapper();
    wrapper();
    
    t.equal(coverage.size, 1);
    t.end();
});

test('@putout/type-checker: instrument: stackIndex: point to the caller of wrapper', (t) => {
    const typeNames = [
        '+: -> StringLiteral',
    ];
    
    const fn = stub().returns([1, true]);
    const coverage = new Map();
    
    const env = {
        TYPE_CHECK: '1',
    };
    
    const create = (overrides) => instrument(typeNames, fn, {
        coverage,
        env,
        ...overrides,
    });
    
    const wrapper = (stackIndex) => create({
        stackIndex,
    });
    
    wrapper(4);
    wrapper(4);
    
    t.equal(coverage.size, 2);
    t.end();
});

test('@putout/type-checker: instrument: skips checkers of dependencies', (t) => {
    const coverage = new Map();
    
    instrument([], () => [], {
        env: {
            TYPE_CHECK: '1',
        },
        coverage,
        stackIndex: 1,
        createError: createError('file:///app/node_modules/happy-mark/lib/heading.js'),
    });
    
    t.equal(coverage.size, 0);
    t.end();
});

test('@putout/type-checker: instrument: skips checkers of dependencies on windows', (t) => {
    const coverage = new Map();
    
    instrument([], () => [], {
        env: {
            TYPE_CHECK: '1',
        },
        coverage,
        stackIndex: 1,
        createError: createError('C:\\app\\node_modules\\happy-mark\\lib\\heading.js'),
    });
    
    t.equal(coverage.size, 0);
    t.end();
});

import {types} from '@putout/babel';
import {test, stub} from 'supertape';
import {tryCatch} from 'try-catch';
import {montag} from 'montag';
import {createTypeChecker} from './type-checker.js';

const {
    isFunction,
    isExportDefaultDeclaration,
    isTSModuleBlock,
} = types;

const callWithParent = (fn) => (path) => fn(path.parentPath);
const isInsideTSModuleBlock = ({parentPath}) => isTSModuleBlock(parentPath);

test('@putout/type-checker: createTypeChecker', (t) => {
    const isBlockLike = createTypeChecker(['Program', 'BlockStatement']);
    const is = isBlockLike({
        type: 'Program',
    });
    
    t.ok(is);
    t.end();
});

test('@putout/type-checker: deepness: no parentPath', (t) => {
    const isBlockLike = callWithParent(createTypeChecker(['Program', 'BlockStatement']));
    
    const is = isBlockLike({
        type: 'Program',
    });
    
    t.notOk(is);
    t.end();
});

test('@putout/type-checker: deepness: parentPath', (t) => {
    const isBlockLike = callWithParent(createTypeChecker(['Program', 'BlockStatement']));
    
    const parentPath = {
        type: 'Program',
    };
    
    const is = isBlockLike({
        parentPath,
    });
    
    t.ok(is);
    t.end();
});

test('@putout/type-checker: predicate', (t) => {
    const isEmptyBody = ({node}) => !node.body.body.length;
    const isBlockLike = callWithParent(createTypeChecker([isEmptyBody]));
    
    const parentPath = {
        type: 'Program',
        node: {
            body: {
                body: [],
            },
        },
    };
    
    const is = isBlockLike({
        parentPath,
    });
    
    t.ok(is);
    t.end();
});

test('@putout/type-checker: tuples', (t) => {
    const hasEmptyFnBody = ({node}) => !node.body.body.length;
    
    const isInsideBlockLike = createTypeChecker([
        isInsideTSModuleBlock,
        ['-', 'BlockStatement'],
        hasEmptyFnBody,
    ]);
    
    const parentPath = {
        type: 'BlockStatement',
        node: {
            body: {
                body: [],
            },
        },
    };
    
    const is = isInsideBlockLike(parentPath);
    
    t.notOk(is);
    t.end();
});

test('@putout/type-checker: tuples: -', (t) => {
    const hasEmptyFnBody = ({node}) => !node.body.body.length;
    
    const isInsideBlockLike = createTypeChecker([
        isInsideTSModuleBlock,
        ['-', 'BlockStatement'],
        hasEmptyFnBody,
    ]);
    
    const parentPath = {
        type: 'BlockStatement',
        node: {
            body: {
                body: [],
            },
        },
    };
    
    const is = isInsideBlockLike(parentPath);
    
    t.notOk(is);
    t.end();
});

test('@putout/type-checker: tuples: dsl', (t) => {
    const hasEmptyFnBody = ({node}) => !node.body.body.length;
    const isInsideExportDefaultWithBody = createTypeChecker([
        ['-: parentPath -> !', isExportDefaultDeclaration],
        ['+', hasEmptyFnBody],
    ]);
    
    const path = {
        parentPath: {
            type: 'ExportDefaultDeclaration',
        },
        type: 'BlockStatement',
        node: {
            body: {
                body: [1],
            },
        },
    };
    
    const is = isInsideExportDefaultWithBody(path);
    
    t.notOk(is);
    t.end();
});

test('@putout/type-checker: tuples: dsl: no', (t) => {
    const isInsideExportDefaultWithBody = createTypeChecker([
        ['+: parentPath -> !', isExportDefaultDeclaration],
    ]);
    
    const path = {
        parentPath: {
            type: 'ExportDefaultDeclaration',
        },
        type: 'BlockStatement',
        node: {
            body: {
                body: [1],
            },
        },
    };
    
    const is = isInsideExportDefaultWithBody(path);
    
    t.notOk(is);
    t.end();
});

test('@putout/type-checker: tuples: dsl: is: no selector', (t) => {
    const hasFnBody = ({node}) => node.body.body.length;
    const isInsideExportDefaultWithBody = createTypeChecker([
        ['+: -> !', hasFnBody],
    ]);
    
    const path = {
        type: 'FunctionDeclaration',
        node: {
            body: {
                body: [1],
            },
        },
    };
    
    const is = isInsideExportDefaultWithBody(path);
    
    t.notOk(is);
    t.end();
});

test('@putout/type-checker: tuples: dsl: type: is', (t) => {
    const isInsideExportDefaultWithBody = createTypeChecker([
        ['+: parentPath -> !', 'ExportDefaultDeclaration'],
    ]);
    
    const path = {
        parentPath: {
            type: 'ExportDefaultDeclaration',
        },
        type: 'BlockStatement',
        node: {
            body: {
                body: [1],
            },
        },
    };
    
    const is = isInsideExportDefaultWithBody(path);
    
    t.notOk(is);
    t.end();
});

test('@putout/type-checker: tuples: dsl: expression: not', (t) => {
    const isInsideExportDefaultWithBody = createTypeChecker([
        '+: parentPath -> !BlockStatement',
    ]);
    
    const path = {
        parentPath: {
            type: 'ExportDefaultDeclaration',
        },
    };
    
    const is = isInsideExportDefaultWithBody(path);
    
    t.ok(is);
    t.end();
});

test('@putout/type-checker: tuples: dsl: expression', (t) => {
    const isInsideExportDefaultWithBody = createTypeChecker([
        '+: parentPath -> ExportDefaultDeclaration',
    ]);
    
    const path = {
        parentPath: {
            type: 'ExportDefaultDeclaration',
        },
    };
    
    const is = isInsideExportDefaultWithBody(path);
    
    t.ok(is);
    t.end();
});

test('@putout/type-checker: tuples: options', (t) => {
    const hasFnBody = (path, {is}) => is;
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
    
    const is = isInsideExportDefaultWithBody(path, {
        is: true,
    });
    
    t.ok(is);
    t.end();
});

test('@putout/type-checker: tuples: dsl: too long path', (t) => {
    const hasEmptyFnBody = ({node}) => !node.body.body.length;
    const isInsideExportDefaultWithBody = createTypeChecker([
        ['-: parentPath.parentPath.parentPath -> !', isExportDefaultDeclaration],
        ['+', hasEmptyFnBody],
    ]);
    
    const path = {
        parentPath: {
            type: 'ExportDefaultDeclaration',
        },
        type: 'BlockStatement',
        node: {
            body: {
                body: [1],
            },
        },
    };
    
    const is = isInsideExportDefaultWithBody(path);
    
    t.notOk(is);
    t.end();
});

test('@putout/type-checker: tuples: dsl: ends with ->', (t) => {
    const beforeIf = createTypeChecker([
        ['+: parentPath ->', isExportDefaultDeclaration],
    ]);
    
    const path = {
        parentPath: {
            type: 'ExportDefaultDeclaration',
        },
    };
    
    const is = beforeIf(path);
    
    t.ok(is);
    t.end();
});

test('@putout/type-checker: tuples: dsl: inside array', (t) => {
    const isInside = createTypeChecker([
        ['+: -> BlockStatement'],
    ]);
    
    const path = {
        type: 'BlockStatement',
    };
    
    const is = isInside(path);
    
    t.ok(is);
    t.end();
});

test('@putout/type-checker: disable instrument', (t) => {
    const instrumentCoverage = stub();
    const overrides = {
        instrumentCoverage,
        instrumentName: 'hello',
    };
    
    createTypeChecker([
        ['+: -> BlockStatement'],
    ], overrides);
    
    const {args} = instrumentCoverage;
    const [, , third] = args[0];
    
    t.equal(third.instrumentName, 'hello');
    t.end();
});

test('@putout/type-checker: instrumentCoverage', (t) => {
    let result;
    const instrument = (typeNames, fn) => {
        [result] = fn({
            type: 'BlockStatement',
        });
    };
    
    const instrumentCoverage = stub(instrument).returns(stub());
    
    const overrides = {
        instrumentCoverage,
    };
    
    const is = createTypeChecker([
        ['+: -> BlockStatement'],
    ], overrides);
    
    is({
        type: 'BlockStatement',
    });
    
    t.equal(result, 0);
    t.end();
});

test('@putout/type-checker: tuples: zero', (t) => {
    const isZero = (a) => !a;
    const isInside = createTypeChecker([
        ['+: body.length ->', isZero],
    ]);
    
    const path = {
        type: 'BlockStatement',
        body: [],
    };
    
    const is = isInside(path);
    
    t.ok(is);
    t.end();
});

test('@putout/type-checker: no successful route', (t) => {
    const isZero = (a) => !a;
    const [error] = tryCatch(createTypeChecker, [
        ['-: body.length ->', isZero],
    ]);
    
    const expected = montag`
        ☝️Looks like type checker missing successful route ('+'), it will always fail
    `;
    
    t.equal(error.message, expected);
    t.end();
});

test('@putout/type-checker: end: +', (t) => {
    const is = createTypeChecker([
        '+: body.length -> +',
    ]);
    
    const result = is({
        body: [1],
    });
    
    t.ok(result);
    t.end();
});

test('@putout/type-checker: end: -', (t) => {
    const is = createTypeChecker([
        '+: body.length -> -',
    ]);
    
    const result = is({
        body: [],
    });
    
    t.ok(result);
    t.end();
});

test('@putout/type-checker: end: undefined', (t) => {
    const is = createTypeChecker([
        '+: node.trailingComments -> -',
    ]);
    
    const result = is({
        node: {},
    });
    
    t.ok(result);
    t.end();
});

test('@putout/type-checker: end: comparison', (t) => {
    const is = createTypeChecker([
        ['-: body.length', '<', 2],
        ['-: body.length', '>', 3],
        ['-: body.length', '<=', 2],
        ['-: body.length', '>=', 4],
        ['+: body.length', '=', 3],
    ]);
    
    const result = is({
        body: [1, 2, 3],
    });
    
    t.ok(result);
    t.end();
});

test('@putout/type-checker: end: comparison: not equal', (t) => {
    const is = createTypeChecker([
        ['-: body.length', '!=', 3],
        ['+: body.length', '!=', 4],
    ]);
    
    const result = is({
        body: [1, 2, 3],
    });
    
    t.ok(result);
    t.end();
});

test('@putout/type-checker: end: comparison: not equal: reject', (t) => {
    const is = createTypeChecker([
        ['-: body.length', '!=', 3],
        ['+: body.length', '>', 0],
    ]);
    
    const result = is({
        body: [
            1,
            2,
            3,
            4,
        ],
    });
    
    t.notOk(result);
    t.end();
});

test('@putout/type-checker: end: fn', (t) => {
    const getMax = (a, {max}) => max;
    
    const is = createTypeChecker([
        ['+: body.length', '>', getMax],
    ]);
    
    const path = {
        body: [1, 2, 3],
    };
    
    const result = is(path, {
        max: 1,
    });
    
    t.ok(result);
    t.end();
});

test('@putout/type-checker: no query node for type check', (t) => {
    const isNotCall = createTypeChecker([
        ['+: parentPath -> !CallExpression'],
    ]);
    
    const result = isNotCall({});
    
    t.ok(result);
    t.end();
});

test('@putout/type-checker: isFunction: cut options', (t) => {
    const isFn = createTypeChecker([
        ['+', isFunction],
    ]);
    
    const node = {
        type: 'FunctionDeclaration',
    };
    
    const result = isFn(node, {
        a: 'b',
    });
    
    t.ok(result);
    t.end();
});

test('@putout/type-checker: no arrow', (t) => {
    const [error] = tryCatch(createTypeChecker, [
        '+: ClassDeclaration',
    ]);
    
    const expected = montag`
        ☝️Looks like typeName includes ':', most likely you forget the arrow: ' -> '
    `;
    
    t.equal(error.message, expected);
    t.end();
});

test('@putout/type-checker: not: not "!"', (t) => {
    const [error] = tryCatch(createTypeChecker, [
        ['-: -> !CallExpression'],
        ['+: -> node.callee.name', '=', 'from'],
    ]);
    
    t.equal(error.message, `☝️Looks like not: 'node.callee.name', it must be empty or '!' in checker: '+: -> node.callee.name'`);
    t.end();
});

test('@putout/type-checker: function as input', (t) => {
    const isPrinter = createTypeChecker([
        '+: printLeadingCommentLine -> +',
    ]);
    
    const fn = stub();
    
    fn.printLeadingCommentLine = true;
    
    const result = isPrinter(fn);
    
    t.ok(result);
    t.end();
});

test('@putout/type-checker: caller', (t) => {
    const instrumentCoverage = stub();
    
    createTypeChecker(['Program'], {
        instrumentCoverage,
    });
    
    const [, , {caller}] = instrumentCoverage.args[0];
    
    t.equal(caller, createTypeChecker);
    t.end();
});

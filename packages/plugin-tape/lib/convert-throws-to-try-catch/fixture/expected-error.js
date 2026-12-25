test('some test', (t) => {
    const fn = () => f('b');
    
    t.throws(fn, Error('x'));
    t.end();
});

test('some test', (t) => {
    t.throws(fn, new TypeError('x'), 'should throw');
    t.end();
});

test('some test', (t) => {
    t.throws(fn, /x\.y/);
    t.end();
});

test('some test', (t) => {
    t.throws(fn, expected);
    t.end();
});

test('some test', (t) => {
    t.throws(fn, Error(message), 'should throw');
    t.end();
});

test('some test', (t) => {
    t.throws(fn, errors.create('x'));
    t.end();
});

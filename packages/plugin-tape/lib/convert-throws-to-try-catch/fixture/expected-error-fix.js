test('some test', (t) => {
    const fn = () => f('b');
    const [error] = tryCatch(fn);
    
    t.equal(error.message, 'x');
    t.end();
});

test('some test', (t) => {
    const [error] = tryCatch(fn);
    t.equal(error.message, 'x', 'should throw');
    t.end();
});

test('some test', (t) => {
    const [error] = tryCatch(fn);
    t.equal(error.message, 'x.y');
    t.end();
});

test('some test', (t) => {
    const [error] = tryCatch(fn);
    t.deepEqual(error, expected);
    t.end();
});

test('some test', (t) => {
    const [error] = tryCatch(fn);
    t.deepEqual(error, Error(message), 'should throw');
    t.end();
});

test('some test', (t) => {
    const [error] = tryCatch(fn);
    t.deepEqual(error, errors.create('x'));
    t.end();
});

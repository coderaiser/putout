test('some test', (t) => {
    const [error] = tryCatch(fn);
    t.ok(error, `should throw ${name}`);
    t.end();
});

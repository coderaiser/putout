test('hello', (t) => {
    run(fn);

    function fn() {}
    t.end();
});

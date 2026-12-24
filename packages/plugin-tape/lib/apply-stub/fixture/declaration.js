test('hello', (t) => {
    function fn() {}
    fn.hello = 'world';
    t.end();
});

test('hello', (t) => {
    const fn = stub();
    
    fn.hello = 'world';
    t.end();
});

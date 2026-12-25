import test from 'supertape';

const names = ['a'];

test('a', (t) => {
    for (const name of names)
        t.ok(name);
    
    t.end();
});

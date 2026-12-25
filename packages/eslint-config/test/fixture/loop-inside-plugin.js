import test from 'supertape';

test('a', (t) => {
    const plugin = {
        fix: (names) => {
            for (const name of names)
                t.ok(name);
        },
    };
    
    t.ok(plugin);
    t.end();
});

import test from 'supertape';

const names = ['a'];

for (const name of names) {
    test(name, (t) => {
        t.end();
    });
}

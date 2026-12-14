import test from 'supertape';
import putout from 'putout';
import {readFixtures} from '../../test/fixture.js';

const __dirname = import.meta.dirname;
const fixture = readFixtures(__dirname, ['hermes', 'hermes-fix']);

test('putout: parser: hermes', (t) => {
    const {code} = putout(fixture.hermes, {
        parser: 'hermes',
        plugins: ['variables'],
    });
    
    const expected = fixture.hermesFix;
    
    t.deepEqual(code, expected);
    t.end();
});

import {execPath} from 'node:process';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {spawnSync} from 'node:child_process';
import {test} from 'supertape';

const require = createRequire(import.meta.url);
const cliPath = fileURLToPath(new URL('tracer.js', import.meta.url));

test('putout: bin: cli: tracer -v', (t) => {
    const {version} = require('../package.json');
    const {stdout} = spawnSync(execPath, [cliPath, '-v'], {
        encoding: 'utf8',
    });
    
    t.equal(stdout, `v${version}\n`);
    t.end();
});

test('putout: bin: cli: tracer: -h', async (t) => {
    const {help} = await import('../lib/cli/help.js');
    const {stdout} = spawnSync(execPath, [cliPath, '-h'], {
        encoding: 'utf8',
    });
    
    t.equal(stdout, `${help()}\n`);
    t.end();
});

test('putout: bin: cli: tracer --no-config', (t) => {
    const {stdout} = spawnSync(execPath, [cliPath, '--no-config'], {
        encoding: 'utf8',
    });
    
    t.equal(stdout, '');
    t.end();
});

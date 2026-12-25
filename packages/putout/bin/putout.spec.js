import {execPath} from 'node:process';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {stripVTControlCharacters} from 'node:util';
import {test} from 'supertape';
import info from '../package.json' with {
    type: 'json',
};

const cliPath = fileURLToPath(new URL('putout.js', import.meta.url));

test('putout: bin: cli: -v', (t) => {
    const {version} = info;
    const {stdout} = spawnSync(execPath, [cliPath, '-v'], {
        encoding: 'utf8',
    });
    
    t.equal(stdout, `v${version}\n`);
    t.end();
});

test('putout: bin: cli: -h', async (t) => {
    const {help} = await import('../lib/cli/help.js');
    const {stdout} = spawnSync(execPath, [cliPath, '-h'], {
        encoding: 'utf8',
    });
    
    t.equal(stdout, `${help()}\n`);
    t.end();
});

test('putout: bin: cli: -f: object', (t) => {
    const {stderr} = spawnSync(execPath, [cliPath, '-f', '{}'], {
        encoding: 'utf8',
    });
    
    const result = stripVTControlCharacters(stderr);
    
    t.equal(result, `🐊 Cannot find package 'putout-formatter-{}'\n`);
    t.end();
});

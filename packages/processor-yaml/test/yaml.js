import {createTest} from '@putout/test/processor';
import {montag} from 'montag';
import {branch, merge} from '../lib/yaml.js';

const test = createTest(import.meta.url, {
    extension: 'yml',
    processors: ['yaml'],
});

test('putout: processor: yaml', async ({process}) => {
    await process('travis', ['travis']);
});

test('putout: processor: yaml: long', async ({noProcess}) => {
    await noProcess('long');
});

test('putout: processor: yaml: actions', async ({noProcess}) => {
    await noProcess('actions');
});

test('putout: processor: yaml: duplicate', async ({comparePlaces}) => {
    await comparePlaces('duplicate', [{
        position: {
            column: 3,
            line: 4,
        },
        message: 'Map keys must be unique',
        rule: 'yaml-parse-error (yaml)',
    }]);
});

test('putout: processor: yaml: travis', async ({comparePlaces}) => {
    await comparePlaces('travis', []);
});

test('putout: processor: yaml: duplicate: file content', async ({noProcess}) => {
    await noProcess('duplicate');
});

test('putout: processor: yaml: merge: a couple items in list: not last', (t) => {
    const rawSource = montag`
        __putout_processor_yaml({
            "filename": "/hello",
            "files": []
        });\n
    `;
    
    const filesystem = montag`
        __putout_processor_filesystem({
            "filename": "/",
            "files": []
        });\n
    `;
    
    const list = [
        filesystem,
        rawSource,
        filesystem,
    ];
    
    const result = merge(rawSource, list);
    
    const expected = montag`
        filename: /hello
        files: []
    ` +
        '\n';
    
    t.equal(result, expected);
    t.end();
});

test('putout: processor: yaml: multiple', async ({comparePlaces}) => {
    await comparePlaces('multiple', []);
});

test('putout: processor: yaml: multiple: file content', async ({noProcess}) => {
    await noProcess('multiple');
});

test('putout: processor: yaml: multiple: multiple-duplicate', async ({comparePlaces}) => {
    await comparePlaces('multiple-duplicate', [{
        position: {
            column: 1,
            line: 4,
        },
        message: 'Map keys must be unique',
        rule: 'yaml-parse-error (yaml)',
    }]);
});

test('putout: processor: yaml: multiple: branch and merge', (t) => {
    const rawSource = montag`
        kind: Service
        ---
        kind: Deployment
    ` + '\n';
    
    const list = branch(rawSource).map(({source}) => source);
    const result = merge(rawSource, list);
    
    t.equal(result, rawSource);
    t.end();
});

test('putout: processor: yaml: empty', (t) => {
    const result = branch('').map(({source}) => source);
    const expected = ['__putout_processor_yaml(null);\n'];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: processor: yaml: multiple: empty document', (t) => {
    const rawSource = montag`
        a: 1
        ---
        ---
        b: 2
        ---
    ` + '\n';
    
    const list = branch(rawSource).map(({source}) => source);
    const result = merge(rawSource, list);
    
    t.equal(result, rawSource);
    t.end();
});

test('putout: processor: yaml: multiple: explicit null', (t) => {
    const rawSource = montag`
        a: 1
        ---
        null
    ` + '\n';
    
    const list = branch(rawSource).map(({source}) => source);
    const result = merge(rawSource, list);
    
    t.equal(result, rawSource);
    t.end();
});

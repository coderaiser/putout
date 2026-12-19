import {readFileSync} from 'node:fs';
import {tryCatch} from 'try-catch';
import {createTest} from '@putout/test/processor';
import {montag} from 'montag';
import {
    branch,
    merge,
    detectBracketSpacing,
} from '../lib/toml.js';

const readFixture = (name) => readFileSync(new URL(`./fixture/${name}.toml`, import.meta.url), 'utf8');

const test = createTest(import.meta.url, {
    extension: 'toml',
    processors: ['toml'],
});

test('putout: processor: toml', async ({noProcess}) => {
    await noProcess('bunfig');
});

test('putout: processor: toml: bunfig', async ({comparePlaces}) => {
    await comparePlaces('bunfig', []);
});

test('putout: processor: toml: duplicate', async ({comparePlaces}) => {
    await comparePlaces('duplicate', [{
        position: {
            column: 0,
            line: 4,
        },
        message: 'Table already defined: install',
        rule: 'toml-parse-error (toml)',
    }]);
});

test('putout: processor: toml: comments stay: set-version', async ({process}) => {
    await process('comments-set-version', {
        plugins: ['pyproject'],
        rules: {
            'pyproject/set-version': ['on', {
                version: '0.5.5',
            }],
        },
    });
});

test('putout: processor: toml: set-version', async ({process}) => {
    await process('set-version', {
        plugins: ['pyproject'],
        rules: {
            'pyproject/set-version': ['on', {
                version: '0.5.5',
            }],
        },
    });
});

test('putout: processor: toml: update-dependency: multiline array', async ({process}) => {
    await process('update-multiline', {
        plugins: ['pyproject'],
        rules: {
            'pyproject/update-dependency': ['on', {
                name: 'libcst',
                version: '1.10',
            }],
        },
    });
});

test('putout: processor: toml: update-dependency: marker', async ({process}) => {
    await process('update-marker', {
        plugins: ['pyproject'],
        rules: {
            'pyproject/update-dependency': ['on', {
                name: 'colorama',
                version: '0.5',
            }],
        },
    });
});

test('putout: processor: toml: update-dependency: project and group', async ({process}) => {
    await process('update-groups', {
        plugins: ['pyproject'],
        rules: {
            'pyproject/update-dependency': ['on', {
                name: 'textual',
                version: '9',
            }],
        },
    });
});

test('putout: processor: toml: add-dependency: dev', async ({process}) => {
    await process('add-dev', {
        plugins: ['pyproject'],
        rules: {
            'pyproject/add-dependency': ['on', {
                name: 'pytest',
                version: '8',
                dev: true,
            }],
        },
    });
});

test('putout: processor: toml: add-dependency: empty array', async ({process}) => {
    await process('add-empty', {
        plugins: ['pyproject'],
        rules: {
            'pyproject/add-dependency': ['on', {
                name: 'psutil',
                version: '6',
            }],
        },
    });
});

test('putout: processor: toml: add-dependency: new group', async ({process}) => {
    await process('add-group', {
        plugins: ['pyproject'],
        rules: {
            'pyproject/add-dependency': ['on', {
                name: 'ruff',
                version: '0.17',
                group: 'lint',
            }],
        },
    });
});

test('putout: processor: toml: remove-dependency: dev', async ({process}) => {
    await process('remove-dev', {
        plugins: ['pyproject'],
        rules: {
            'pyproject/remove-dependency': ['on', {
                name: 'ty',
            }],
        },
    });
});

test('putout: processor: toml: remove-dependency: middle of array', async ({process}) => {
    await process('remove-middle', {
        plugins: ['pyproject'],
        rules: {
            'pyproject/remove-dependency': ['on', {
                name: 'colorama',
            }],
        },
    });
});

test('putout: processor: toml: no change: pyproject', async ({noProcess}) => {
    await noProcess('pyproject-mini');
});

test('putout: processor: toml: no change: comments', async ({noProcess}) => {
    await noProcess('pyproject-comments');
});

test('putout: processor: toml: no change: datetime', async ({noProcess}) => {
    await noProcess('datetime');
});

test('putout: processor: toml: merge: no change', (t) => {
    const rawSource = montag`
                
                extend-exclude = ["ChangeLog"]
    
    `;
    
    const [{source}] = branch(rawSource);
    const result = merge(rawSource, [source]);
    
    t.equal(result, rawSource);
    t.end();
});

test('putout: processor: toml: no report: quotes', async ({comparePlaces}) => {
    await comparePlaces('quotes', []);
});

test('putout: processor: toml: merge: empty raw source: create file', (t) => {
    const source = montag`
        __putout_processor_toml({
            "install": {
                "lockfile": false,
                "linker": "hoisted"
            }
        });\n
    `;
    
    const result = merge('', [source]);
    
    const expected = montag`
        [install]
        lockfile = false
        linker = "hoisted"\n
    `;
    
    t.equal(result, expected);
    t.end();
});

test('putout: processor: toml: merge: broken fix JSON: throws', (t) => {
    const rawSource = 'value = "x"\n';
    const broken = montag`
        __putout_processor_toml({
            value: x_without_quotes
        });\n
    `;
    
    const [error] = tryCatch(merge, rawSource, [broken]);
    
    t.match(error.message, 'JSON');
    t.end();
});

test('putout: processor: toml: merge: raw source is not valid TOML: throws', (t) => {
    const rawSource = montag`
        __putout_processor_toml({
            "hello": {
                "world": "hello"
            }
        });\n
    `;
    
    const [error] = tryCatch(merge, rawSource, [rawSource]);
    
    t.match(error.message, 'Error parsing TOML');
    t.end();
});

test('putout: processor: toml: merge: pyproject-mini: key order only', (t) => {
    const rawSource = readFixture('pyproject-mini');
    
    const {project, ...rest} = JSON.parse(
        branch(rawSource)[0]
            .source
            .replace(/^[^(]*\(/, '')
            .replace(/\);\s*$/, ''),
    );
    
    const fixedSource = `__putout_processor_toml(${JSON.stringify({...rest, project}, null, 4)});\n`;
    const result = merge(rawSource, [fixedSource]);
    
    t.equal(result, rawSource);
    t.end();
});

test('putout: processor: toml: merge: pyproject-mini: add new table', (t) => {
    const rawSource = readFixture('pyproject-mini');
    const [{source}] = branch(rawSource);
    const fixedSource = source.replace('"tool": {', '"tool": {\n        "release-tool": {"enabled": true},');
    const result = merge(rawSource, [fixedSource]);
    
    t.match(result, 'release-tool = { enabled = true }');
    t.end();
});

test('putout: processor: toml: merge: null value: throws', (t) => {
    const rawSource = 'value = "x"\n';
    const [{source}] = branch(rawSource);
    const fixedSource = source.replace('"value": "x"', '"value": null');
    const [error] = tryCatch(merge, rawSource, [fixedSource]);
    
    t.match(error.message, 'null');
    t.end();
});

test('putout: processor: toml: detectBracketSpacing: spaced style', (t) => {
    const result = detectBracketSpacing('a = { x = 1 }\n');
    
    t.ok(result);
    t.end();
});

test('putout: processor: toml: detectBracketSpacing: tight style', (t) => {
    const result = detectBracketSpacing('a = {x = 1}\n');
    
    t.notOk(result);
    t.end();
});

test('putout: processor: toml: detectBracketSpacing: no inline tables', (t) => {
    const result = detectBracketSpacing('name = "x"\n');
    
    t.notOk(result);
    t.end();
});

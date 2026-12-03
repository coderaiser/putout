import {types} from '@putout/babel';
import {tryCatch} from 'try-catch';
import test from 'supertape';
import putout from 'putout';
import * as convertEsmToCommonjs from '@putout/plugin-nodejs/convert-esm-to-commonjs';
import * as pluginMarkdown from '@putout/plugin-markdown';
import {
    __yaml,
    __json,
    __toml,
    __filesystem,
    toJS,
    fromJS,
} from '@putout/operator-json';
import {
    findFile,
    readFileContent,
} from '@putout/operator-filesystem';
import {montag} from 'montag';
import {matchFiles} from './match-files.js';

const {stringLiteral, objectProperty} = types;

const {
    parse,
    transform,
    print,
} = putout;

const {stringify} = JSON;
const noop = () => {};

test('putout: operator: match-files: places', (t) => {
    const plugin = {
        report: () => 'hello',
        fix: noop,
        traverse: ({push}) => ({
            [__json]: push,
        }),
    };
    
    const source = stringify({
        type: 'directory',
        filename: '/',
        files: [{
            type: 'file',
            filename: 'tsconfig.json',
        }],
    });
    
    const jsSource = toJS(source, __filesystem);
    
    const files = {
        'tsconfig.json': plugin,
    };
    
    const {places} = putout(jsSource, {
        fix: false,
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const expected = [{
        message: 'hello',
        position: {
            column: 74,
            line: 1,
        },
        rule: 'match-files',
    }];
    
    t.deepEqual(places, expected);
    t.end();
});

test('putout: operator: match-files: transform', (t) => {
    const plugin = {
        report: () => 'hello',
        fix: (path) => {
            const property = objectProperty(stringLiteral('hello'), stringLiteral('world'));
            
            path.node.properties.push(property);
        },
        traverse: ({push}) => ({
            [__json]: (path) => {
                const __objectPath = path.get('arguments.0');
                
                if (__objectPath.node.properties.length)
                    return;
                
                push(__objectPath);
            },
        }),
    };
    
    const source = stringify({
        type: 'directory',
        filename: '/',
        files: [{
            type: 'file',
            filename: '/tsconfig.json',
        }],
    });
    
    const jsSource = toJS(source, __filesystem);
    
    const files = {
        'tsconfig.json': plugin,
    };
    
    const {code} = putout(jsSource, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const ast = parse(code);
    
    const [filePath] = findFile(ast, 'tsconfig.json');
    const content = readFileContent(filePath);
    const result = JSON.parse(content);
    
    const expected = {
        hello: 'world',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: transform: printer options', (t) => {
    const plugin = {
        report: () => 'hello',
        fix: (path) => {
            const property = objectProperty(stringLiteral('hello'), stringLiteral('world'));
            
            path.node.properties.push(property);
        },
        traverse: ({push}) => ({
            [__json]: (path) => {
                const __objectPath = path.get('arguments.0');
                
                if (__objectPath.node.properties.length)
                    return;
                
                push(__objectPath);
            },
        }),
    };
    
    const source = stringify({
        type: 'directory',
        filename: '/',
        files: [{
            type: 'file',
            filename: '/tsconfig.json',
        }],
    });
    
    const jsSource = toJS(source, __filesystem);
    
    const files = {
        'tsconfig.json': {
            printer: ['putout', {
                format: {
                    indent: '  ',
                },
            }],
            plugins: [
                ['transform', plugin],
            ],
        },
    };
    
    const {code} = putout(jsSource, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const ast = parse(code);
    
    const [filePath] = findFile(ast, 'tsconfig.json');
    const result = readFileContent(filePath);
    
    const expected = JSON.stringify({
        hello: 'world',
    }, null, 2) +
        '\n';
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: no files found', (t) => {
    const plugin = {};
    const source = stringify({
        type: 'directory',
        filename: '/',
        files: [],
    });
    
    const jsSource = toJS(source, __filesystem);
    
    const files = {
        'tsconfig.json': plugin,
    };
    
    const {places} = putout(jsSource, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    t.notOk(places.length);
    t.end();
});

test('putout: operator: match-files: no plugin', (t) => {
    const plugin = '';
    const files = {
        'tsconfig.json': plugin,
    };
    
    const [error] = tryCatch(matchFiles, files);
    
    t.equal(error?.message, `☝️ Looks like provided to 'matchFiles()' typeof of plugin is not an 'object' but 'string'`);
    t.end();
});

test('putout: operator: match-files: js', (t) => {
    const content = `export const hello = 'world'`;
    const source = stringify({
        type: 'directory',
        filename: '/',
        files: [{
            type: 'file',
            filename: 'index.cjs',
            content,
        }],
    });
    
    const files = {
        '*.cjs': convertEsmToCommonjs,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const [filePath] = findFile(ast, 'index.cjs');
    const result = readFileContent(filePath);
    const expected = `module.exports.hello = 'world';\n`;
    
    t.equal(result, expected);
    t.end();
});

test('putout: operator: match-files: couple', (t) => {
    const content = `export const hello = 'world'`;
    const source = stringify([
        '/',
        ['/index.cjs', content],
        ['/.madrun.cjs', content],
    ]);
    
    const files = {
        '*.cjs': convertEsmToCommonjs,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = [
        '/',
        ['/index.cjs', 'bW9kdWxlLmV4cG9ydHMuaGVsbG8gPSAnd29ybGQnOwo='],
        ['/.madrun.cjs', 'bW9kdWxlLmV4cG9ydHMuaGVsbG8gPSAnd29ybGQnOwo='],
    ];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: typescript', (t) => {
    const content = 'const x: number = 5';
    const source = stringify([
        '/',
        ['/index.ts', content],
        ['/index.cts', content],
        ['/index.mts', content],
        ['/index.tsx', content],
    ]);
    
    const files = {
        '*.ts': convertEsmToCommonjs,
        '*.cts': convertEsmToCommonjs,
        '*.mts': convertEsmToCommonjs,
        '*.tsx': convertEsmToCommonjs,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = [
        '/',
        ['/index.ts', content],
        ['/index.cts', content],
        ['/index.mts', content],
        ['/index.tsx', content],
    ];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: ignore', (t) => {
    const source = stringify([
        '/',
        '/hello/',
        '/hello/fixture/',
        [
            '/hello/fixture/index.ts',
            'bW9kdWxlLmV4cG9ydHMueCA9IDU7Cg==',
        ],
    ]);
    
    const files = {
        '*.ts': convertEsmToCommonjs,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': ['on', {
                ignore: ['**/fixture'],
            }],
        },
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = [
        '/',
        '/hello/',
        '/hello/fixture/',
        [
            '/hello/fixture/index.ts',
            'bW9kdWxlLmV4cG9ydHMueCA9IDU7Cg==',
        ],
    ];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: save to other file', (t) => {
    const content = 'export const x = 5';
    const source = stringify([
        '/',
        ['/index.ts', content],
    ]);
    
    const files = {
        'index.ts -> hello.ts': convertEsmToCommonjs,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': 'on',
        },
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = ['/', [
        '/hello.ts',
        'bW9kdWxlLmV4cG9ydHMueCA9IDU7Cg==',
    ]];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: search outputfile in current directory only', (t) => {
    const content = 'export const x = 5';
    const source = stringify([
        '/',
        '/hello/',
        '/hello/hello.ts',
        ['/index.ts', content],
    ]);
    
    const files = {
        'index.ts -> hello.ts': convertEsmToCommonjs,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': 'on',
        },
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = [
        '/',
        '/hello/',
        '/hello/hello.ts',
        [
            '/hello.ts',
            'bW9kdWxlLmV4cG9ydHMueCA9IDU7Cg==',
        ],
    ];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: search outputfile in current directory only: overwrite', (t) => {
    const content = 'export const x = 5';
    const source = stringify([
        '/',
        '/hello/',
        '/hello/hello.ts',
        '/hello.ts',
        ['/index.ts', content],
    ]);
    
    const files = {
        'index.ts -> hello.ts': convertEsmToCommonjs,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': 'on',
        },
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = [
        '/',
        '/hello/',
        '/hello/hello.ts',
        [
            '/hello.ts',
            'bW9kdWxlLmV4cG9ydHMueCA9IDU7Cg==',
        ],
    ];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: save to other file: exists', (t) => {
    const content = 'export const x = 5';
    const source = stringify([
        '/',
        ['/index.ts', content],
        '/hello.ts',
    ]);
    
    const files = {
        'index.ts -> hello.ts': convertEsmToCommonjs,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': 'on',
        },
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = ['/', [
        '/hello.ts',
        'bW9kdWxlLmV4cG9ydHMueCA9IDU7Cg==',
    ]];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: __name', (t) => {
    const source = stringify([
        '/',
        ['/.eslintrc.js', '{}'],
    ]);
    
    const files = {
        '__name.js -> __name.json': convertEsmToCommonjs,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': ['on', {
                filename: '.eslintrc.js',
            }],
        },
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = [
        '/',
        ['/.eslintrc.js', '{}'],
    ];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: default filename', (t) => {
    const source = stringify([
        '/',
        ['/.eslintrc.js', '{}'],
    ]);
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        plugins: [
            ['match-files', matchFiles({
                filename: '*.js',
                files: {
                    '__name.js -> __name.jsx': {
                        report: () => '',
                        fix: noop,
                        include: () => [
                            'Program',
                        ],
                    },
                },
            })],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = [
        '/',
        ['/.eslintrc.jsx', 'e30K'],
    ];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: __name: dot', (t) => {
    const source = stringify(['/', [
        '/index.mjs',
        'export default {}',
    ]]);
    
    const files = {
        '__name.mjs -> __name.cjs': convertEsmToCommonjs,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': ['on', {
                filename: 'index.mjs',
            }],
        },
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = ['/', [
        '/index.cjs',
        'bW9kdWxlLmV4cG9ydHMgPSB7fTsK',
    ]];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: __name: double ext', (t) => {
    const source = stringify(['/', [
        '/.mjsindex.mjs',
        'export default {}',
    ]]);
    
    const files = {
        '__name.mjs -> __name.cjs': convertEsmToCommonjs,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': ['on', {
                filename: '.mjsindex.mjs',
            }],
        },
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = ['/', [
        '/.mjsindex.cjs',
        'bW9kdWxlLmV4cG9ydHMgPSB7fTsK',
    ]];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: options', (t) => {
    const source = stringify(['/', [
        '/index.mjs',
        'export default {}',
    ]]);
    
    const files = {
        '__name.mjs -> __name.cjs': {
            plugins: [
                ['convert', convertEsmToCommonjs],
            ],
        },
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': ['on', {
                filename: 'index.mjs',
            }],
        },
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = ['/', [
        '/index.cjs',
        'bW9kdWxlLmV4cG9ydHMgPSB7fTsK',
    ]];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: exclude', (t) => {
    const source = stringify([
        '/',
        ['/index.mjs', 'export default {}'],
        ['/hello.mjs', 'export default {}'],
    ]);
    
    const options = {
        files: {
            '__name.mjs -> __name.cjs': {
                plugins: [
                    ['convert', convertEsmToCommonjs],
                ],
            },
        },
        exclude: ['hello.mjs'],
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': ['on', {
                filename: '*.mjs',
            }],
        },
        plugins: [
            ['match-files', matchFiles(options)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const expected = [
        '/',
        ['/hello.mjs', 'export default {}'],
        ['/index.cjs', 'bW9kdWxlLmV4cG9ydHMgPSB7fTsK'],
    ];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: yaml to json', (t) => {
    const content = montag`
                    
                    name: Node CI
                    on:
                      push:
                        branches: master
    
    `;
    
    const source = stringify([
        '/',
        ['/actions.yaml', content],
    ]);
    
    const convertYamlToJSON = {
        report: () => '',
        replace: () => ({
            [__yaml]: __json,
        }),
    };
    
    const files = {
        'actions.yaml -> actions.json': convertYamlToJSON,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': 'on',
        },
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const json = btoa(
        stringify({
            name: 'Node CI',
            on: {
                push: {
                    branches: 'master',
                },
            },
        }, null, 4) +
        '\n',
    );
    
    const expected = ['/', ['/actions.json', json]];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: json to yaml', (t) => {
    const content = stringify({
        name: 'Node CI',
        on: {
            push: {
                branches: 'master',
            },
        },
    }, null, 4);
    
    const source = stringify([
        '/',
        ['/actions.json', content],
    ]);
    
    const convertJsonToYaml = {
        report: () => '',
        replace: () => ({
            [__json]: __yaml,
        }),
    };
    
    const files = {
        'actions.json -> actions.yaml': convertJsonToYaml,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': 'on',
        },
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const json = btoa('name: Node CI\non:\n  push:\n    branches: master\n');
    const expected = ['/', ['/actions.yaml', json]];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: toml to json', (t) => {
    const content = montag`
        [install]
        lockfile = false
        linker = "hoisted"
    `;
    
    const source = stringify([
        '/',
        ['/bunfig.toml', content],
    ]);
    
    const convertTomlToJSON = {
        report: () => '',
        replace: () => ({
            [__toml]: __json,
        }),
    };
    
    const files = {
        'bunfig.toml -> bunfig.json': convertTomlToJSON,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        rules: {
            'match-files': 'on',
        },
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const json = btoa(
        stringify({
            install: {
                lockfile: false,
                linker: 'hoisted',
            },
        }, null, 4) +
        '\n',
    );
    
    const expected = ['/', ['/bunfig.json', json]];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: json to toml', (t) => {
    const content = stringify({
        install: {
            lockfile: false,
            linker: 'hoisted',
        },
    });
    
    const source = stringify([
        '/',
        ['/bunfig.json', content],
    ]);
    
    const convertTomlToJSON = {
        report: () => '',
        replace: () => ({
            [__json]: __toml,
        }),
    };
    
    const files = {
        'bunfig.json -> bunfig.toml': convertTomlToJSON,
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const toml = btoa(montag`
        [install]
        lockfile = false
        linker = "hoisted"\n
    `);
    
    const expected = ['/', ['/bunfig.toml', toml]];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: markdown', (t) => {
    const content = montag`
        # Hello  world
    `;
    
    const source = stringify([
        '/',
        ['/README.md', content],
    ]);
    
    const files = {
        'README.md': {
            plugins: [
                ['markdown', pluginMarkdown],
            ],
        },
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const markdown = btoa('# Hello world\n');
    
    const expected = ['/', ['/README.md', markdown]];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: markdown: json', (t) => {
    const content = montag`
        # Hello  world
        
        \`\`\`json
        {
            "hello": "world"
        }
        \`\`\`
    `;
    
    const source = stringify([
        '/',
        ['/README.md', content],
    ]);
    
    const files = {
        'README.md': {
            plugins: [
                ['markdown', pluginMarkdown],
            ],
        },
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const markdown = btoa(montag`
        # Hello world
        
        \`\`\`json
        {
            "hello": "world"
        }
        \`\`\`\n
    `);
    
    const expected = ['/', ['/README.md', markdown]];
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: operator: match-files: throws', (t) => {
    const content = montag`
        # Hello  world
        
        \`\`\`json
        {
            "hello": "world"
        }
        \`\`\`
    `;
    
    const source = stringify([
        '/',
        ['/README.md', content],
    ]);
    
    const plugin = {
        report: () => '',
        replace: () => {
            throw Error('hello');
        },
    };
    
    const files = {
        'README.md': {
            plugins: [
                ['markdown', plugin],
            ],
        },
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    const [error] = tryCatch(transform, ast, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const expected = '/README.md: hello';
    
    t.equal(error.message, expected);
    t.end();
});

test('putout: operator: match-files: throws on fix', (t) => {
    const content = montag`
        # Hello  world
        
        \`\`\`json
        {
            "hello": "world"
        }
        \`\`\`
    `;
    
    const source = stringify([
        '/',
        ['/README.md', content],
    ]);
    
    const plugin = {
        report: () => '',
        include: () => [
            'Program',
        ],
        fix: () => {
            throw Error('hello');
        },
    };
    
    const files = {
        'README.md': {
            plugins: [
                ['markdown', plugin],
            ],
        },
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    const [error] = tryCatch(transform, ast, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const expected = '/README.md: hello';
    
    t.equal(error.message, expected);
    t.end();
});

test('putout: operator: match-files: css', (t) => {
    const plugin = {
        report: () => `Use 'var' instead of 'rgb'`,
        replace: () => ({
            'functionValue("rgb", __a)': 'functionValue("var", ["--shadow-color"])',
        }),
    };
    
    const content = montag`
        .hello {
            box-shadow: 0 -4px 16px rgb(0 0 0 / 20%);
        }
    `;
    
    const source = stringify(['/', ['/style.css', btoa(content)]]);
    
    const files = {
        '*.css': {
            plugins: [
                ['css', plugin],
            ],
        },
    };
    
    const jsSource = toJS(source, __filesystem);
    const ast = parse(jsSource);
    
    transform(ast, {
        plugins: [
            ['match-files', matchFiles(files)],
        ],
    });
    
    const result = JSON.parse(fromJS(
        print(ast),
        __filesystem,
    ));
    
    const css = btoa(montag`
        .hello {
            box-shadow: 0 -4px 16px var(--shadow-color);
        }\n
    `);
    
    const expected = ['/', ['/style.css', css]];
    
    t.deepEqual(result, expected);
    t.end();
});

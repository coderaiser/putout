import test from 'supertape';
import {parseForESLint} from 'vue-eslint-parser';
import {montag} from 'montag';
import {
    isVue,
    getScriptBlocks,
    getPosition,
    wrapCode,
} from './vue.js';

const transformScriptBlock = ({text, line, isTS}) => ({
    text,
    line,
    isTS,
});

const parse = (text) => {
    const {services} = parseForESLint(text, {
        sourceType: 'module',
        ecmaVersion: 2026,
    });
    
    return {
        text,
        parserServices: services,
    };
};

test('eslint-plugin-putout: putout: vue: isVue', (t) => {
    const source = parse('<template><div/></template>');
    const result = isVue(source);
    
    t.ok(result);
    t.end();
});

test('eslint-plugin-putout: putout: vue: isVue: no parserServices', (t) => {
    const result = isVue({
        text: 'const a = 5',
    });
    
    t.notOk(result);
    t.end();
});

test('eslint-plugin-putout: putout: vue: isVue: no getDocumentFragment', (t) => {
    const result = isVue({
        text: 'const a = 5',
        parserServices: {},
    });
    
    t.notOk(result);
    t.end();
});

test('eslint-plugin-putout: putout: vue: getScriptBlocks', (t) => {
    const source = parse(`<script>\nconst a = 5;\n</script>\n`);
    const result = getScriptBlocks(source);
    
    const expected = [{
        text: '\nconst a = 5;\n',
        range: [8, 22],
        line: 1,
        column: 8,
        isTS: false,
    }];
    
    t.deepEqual(result, expected);
    t.end();
});

test('eslint-plugin-putout: putout: vue: getScriptBlocks: script and script setup', (t) => {
    const source = parse(montag`
        <script lang="ts">
        export const a = 1;
        </script>
        <script setup lang="ts">
        const b = 2;
        </script>
    `);
    
    const result = getScriptBlocks(source).map(transformScriptBlock);
    
    const expected = [{
        text: '\nexport const a = 1;\n',
        line: 1,
        isTS: true,
    }, {
        text: '\nconst b = 2;\n',
        line: 4,
        isTS: true,
    }];
    
    t.deepEqual(result, expected);
    t.end();
});

test('eslint-plugin-putout: putout: vue: getScriptBlocks: tsx', (t) => {
    const source = parse('<script lang="tsx">\nconst a = 5;\n</script>');
    const [{isTS}] = getScriptBlocks(source);
    
    t.ok(isTS);
    t.end();
});

test('eslint-plugin-putout: putout: vue: getScriptBlocks: jsx', (t) => {
    const source = parse('<script lang="jsx">\nconst a = 5;\n</script>');
    const [{isTS}] = getScriptBlocks(source);
    
    t.notOk(isTS);
    t.end();
});

test('eslint-plugin-putout: putout: vue: getScriptBlocks: no script', (t) => {
    const source = parse('<template><div/></template>');
    const result = getScriptBlocks(source);
    const expected = [];
    
    t.deepEqual(result, expected);
    t.end();
});

test('eslint-plugin-putout: putout: vue: getScriptBlocks: empty script', (t) => {
    const source = parse('<script src="./a.js"></script>');
    const result = getScriptBlocks(source);
    const expected = [];
    
    t.deepEqual(result, expected);
    t.end();
});

test('eslint-plugin-putout: putout: vue: getScriptBlocks: script inside template', (t) => {
    const source = parse('<template><script>const a = 5;</script></template>');
    const result = getScriptBlocks(source);
    const expected = [];
    
    t.deepEqual(result, expected);
    t.end();
});

test('eslint-plugin-putout: putout: vue: getScriptBlocks: no end tag', (t) => {
    const source = parse('<script>\nconst a = 5;\n');
    const [{
        text,
        range,
    }] = getScriptBlocks(source);
    
    const result = {
        text,
        range,
    };
    
    const expected = {
        text: '\nconst a = 5;\n',
        range: [8, 22],
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('eslint-plugin-putout: putout: vue: getPosition: first line', (t) => {
    const result = getPosition({
        line: 1,
        column: 8,
    }, {
        line: 3,
        column: 5,
    });
    
    const expected = {
        line: 3,
        column: 13,
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('eslint-plugin-putout: putout: vue: getPosition: not first line', (t) => {
    const result = getPosition({
        line: 3,
        column: 8,
    }, {
        line: 2,
        column: 4,
    });
    
    const expected = {
        line: 4,
        column: 8,
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('eslint-plugin-putout: putout: vue: wrapCode: keeps whitespace around code', (t) => {
    const result = wrapCode('\n  const a = 5;\n\n', 'const b = 6;\n');
    
    t.equal(result, '\n  const b = 6;\n\n');
    t.end();
});

test('eslint-plugin-putout: putout: vue: wrapCode: empty code', (t) => {
    const result = wrapCode('\nconst a = 5;\n', '');
    
    t.equal(result, '\n');
    t.end();
});

import {lint as lintCSS} from '@putout/processor-css';

const transformBlock = ({source, startLine, extension}) => ({
    source,
    startLine,
    extension,
});

const SCRIPT_LANGS = new Set([
    'js',
    'jsx',
    'ts',
    'tsx',
]);

const CSS_LANGS = new Set(['css']);

const isEmpty = ({content}) => !content.trim();
const hasSrc = ({src}) => Boolean(src);
const byOffset = (a, b) => a.start - b.start;
const countLines = (a) => a.split('\n').length;

// a file with styles only is fine for a linter
const isCompilerError = ({message}) => !message.startsWith('At least one <template> or <script>');

const VUE_SYNTAX = [
    /^Unknown pseudo-class selector ":(deep|slotted|global)"/,
    /^Unknown pseudo-element selector "::v-(deep|slotted|global)"/,
    /^Unknown value ".*v-bind\(.*" for property/,
];

const isNotVueSyntax = ({message}) => !VUE_SYNTAX.some((a) => a.test(message));

const toPlace = ({message, loc}) => ({
    message,
    rule: 'parser (vue)',
    position: {
        line: loc?.start.line || 1,
        column: loc?.start.column || 1,
    },
});

export const files = ['*.vue'];

export const branch = async (rawSource) => {
    const blocks = await getScripts(rawSource);
    
    return blocks.map(transformBlock);
};

export const merge = async (rawSource, list) => {
    const blocks = await getScripts(rawSource);
    
    return replaceBlocks(rawSource, blocks, list);
};

export const lint = async (rawSource, {fix} = {}) => {
    const {errors} = await parseSFC(rawSource);
    const compilerPlaces = errors
        .filter(isCompilerError)
        .map(toPlace);
    
    // don't touch a file which vue cannot compile
    if (compilerPlaces.length)
        return [rawSource, compilerPlaces];
    
    const blocks = await getStyles(rawSource);
    const list = [];
    const places = [];
    let shift = 0;
    
    for (const {source, startLine} of blocks) {
        const [code, stylePlaces] = await lintCSS(source, {
            fix,
        });
        
        for (const place of stylePlaces.filter(isNotVueSyntax)) {
            place.position.line += startLine + shift;
            places.push(place);
        }
        
        shift += countLines(code) - countLines(source);
        list.push(code);
    }
    
    return [
        replaceBlocks(rawSource, blocks, list),
        places,
    ];
};

async function parseSFC(rawSource) {
    const {parse} = await import('@vue/compiler-sfc');
    
    return parse(rawSource, {
        sourceMap: false,
    });
}

async function getScripts(rawSource) {
    const {descriptor, errors} = await parseSFC(rawSource);
    
    if (errors.some(isCompilerError))
        return [];
    
    const {script, scriptSetup} = descriptor;
    
    return [script, scriptSetup]
        .filter(Boolean)
        .filter(isSupported(
            SCRIPT_LANGS,
            'js',
        ))
        .map(createBlock)
        .sort(byOffset);
}

async function getStyles(rawSource) {
    const {descriptor} = await parseSFC(rawSource);
    
    return descriptor
        .styles
        .filter(isSupported(CSS_LANGS, 'css'))
        .map(createBlock);
}

const isSupported = (langs, defaultLang) => (block) => {
    if (hasSrc(block) || isEmpty(block))
        return false;
    
    return langs.has(block.lang || defaultLang);
};

function createBlock({content, lang, loc}) {
    const [newline] = /^(\r?\n)?/.exec(content);
    
    return {
        newline,
        source: content.slice(newline.length),
        start: loc.start.offset,
        end: loc.end.offset,
        startLine: loc.start.line - 1 + Number(Boolean(newline)),
        extension: lang || 'js',
    };
}

function replaceBlocks(rawSource, blocks, list) {
    let result = rawSource;
    
    for (const [i, {start, end, newline}] of blocks
        .entries()
        .toArray()
        .reverse()) {
        result = result.slice(0, start) + newline + list[i] + result.slice(end);
    }
    
    return result;
}

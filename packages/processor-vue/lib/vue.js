import {lint as lintCSS} from '@putout/processor-css';
import {convertCssToJs, convertJsToCss} from '@putout/operator-css';
import {
    __css,
    fromJS,
    toJS,
} from '@putout/operator-json';
import {tryCatch} from 'try-catch';

const transformPrintBlock = (list) => (block, i) => printBlock(block, list[i]);
const isTestable = (message) => (a) => a.test(message);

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
const isSyntaxError = ({rule}) => rule.startsWith('CssSyntaxError');

function cssToJS(css) {
    return toJS(convertCssToJs(css), __css);
}

const isCompilerError = ({message}) => !message.startsWith('At least one <template> or <script>');

const VUE_SYNTAX = [
    /^Unknown pseudo-class selector ":(deep|slotted|global)"/,
    /^Unknown pseudo-element selector "::v-(deep|slotted|global)"/,
    /^Unknown value ".*v-bind\(.*" for property/,
    /^Invalid selector .*combinators are invalid after "::v-deep"/,
];

const isNotVueSyntax = ({message}) => !VUE_SYNTAX.some(isTestable(message));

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
    const blocks = await getBlocks(rawSource);
    
    return blocks.map(transformBlock);
};

export const merge = async (rawSource, list) => {
    const blocks = await getBlocks(rawSource);
    const codes = blocks.map(transformPrintBlock(list));
    
    return replaceBlocks(rawSource, blocks, codes);
};

export const lint = async (rawSource, {fix} = {}) => {
    const {errors} = await parseSFC(rawSource);
    const compilerPlaces = errors
        .filter(isCompilerError)
        .map(toPlace);
    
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

async function getBlocks(rawSource) {
    const scripts = await getScripts(rawSource);
    const styles = await getStylesAsJS(rawSource);
    
    return [...scripts, ...styles].sort(byOffset);
}

async function getStylesAsJS(rawSource) {
    const {errors} = await parseSFC(rawSource);
    
    if (errors.some(isCompilerError))
        return [];
    
    const blocks = await getStyles(rawSource);
    const result = [];
    
    for (const block of blocks) {
        const [, places] = await lintCSS(block.source, {
            fix: false,
        });
        
        if (places.some(isSyntaxError))
            continue;
        
        const [error, source] = tryCatch(cssToJS, block.source);
        
        if (error)
            continue;
        
        result.push({
            ...block,
            css: block.source,
            source,
            extension: 'css',
        });
    }
    
    return result;
}

function printBlock({source, css}, code) {
    if (!css)
        return code;
    
    if (code === source)
        return css;
    
    const printed = convertJsToCss(fromJS(code, __css));
    
    if (css.endsWith('\n'))
        return printed;
    
    return printed.trimEnd();
}

async function getStyles(rawSource) {
    const {descriptor} = await parseSFC(rawSource);
    
    return descriptor.styles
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

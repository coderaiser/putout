import {lint} from '@putout/processor-css';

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

export const files = ['*.vue'];

export const branch = async (rawSource) => {
    const blocks = await getScripts(rawSource);
    
    return blocks.map(transformBlock);
};

export const merge = async (rawSource, list) => {
    const blocks = await getScripts(rawSource);
    
    return replaceBlocks(rawSource, blocks, list);
};

export const find = async (rawSource) => {
    const blocks = await getStyles(rawSource);
    const allPlaces = [];
    
    for (const {source, startLine} of blocks) {
        const [, places] = await lint(source, {
            fix: false,
        });
        
        for (const place of places)
            place.position.line += startLine;
        
        allPlaces.push(...places);
    }
    
    return allPlaces;
};

export const fix = async (rawSource) => {
    const blocks = await getStyles(rawSource);
    const list = [];
    
    for (const {source} of blocks) {
        const [code] = await lint(source, {
            fix: true,
        });
        
        list.push(code);
    }
    
    return replaceBlocks(rawSource, blocks, list);
};

async function parseDescriptor(rawSource) {
    const {parse} = await import('@vue/compiler-sfc');
    const {descriptor} = parse(rawSource, {
        sourceMap: false,
    });
    
    return descriptor;
}

async function getScripts(rawSource) {
    const {script, scriptSetup} = await parseDescriptor(rawSource);
    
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
    const {styles} = await parseDescriptor(rawSource);
    
    return styles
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

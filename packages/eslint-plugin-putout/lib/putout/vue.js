import {operator} from 'putout';

const {createTypeChecker} = operator;
const createBlockElementText = (text) => (element) => createBlock(element, text);

const TS_LANGS = new Set([
    'ts',
    'tsx',
]);

const isScript = createTypeChecker([
    ['-: type', '!=', 'VElement'],
    ['+: name', '=', 'script'],
]);

const isLang = ({key}) => key.name === 'lang';

export const isVue = ({parserServices}) => {
    if (!parserServices)
        return false;
    
    const {getDocumentFragment} = parserServices;
    
    return getDocumentFragment;
};

export const getScriptBlocks = ({text, parserServices}) => {
    const fragment = parserServices.getDocumentFragment();
    
    return fragment.children
        .filter(isScript)
        .filter(hasContent)
        .map(createBlockElementText(text));
};

function hasContent({startTag, endTag, range}) {
    const [, start] = startTag.range;
    const end = endTag ? endTag.range[0] : range[1];
    
    return end > start;
}

function createBlock(element, text) {
    const {
        startTag,
        endTag,
        range,
    } = element;
    
    const [, start] = startTag.range;
    const end = endTag ? endTag.range[0] : range[1];
    const {line, column} = startTag.loc.end;
    
    return {
        text: text.slice(start, end),
        range: [start, end],
        line,
        column,
        isTS: isTS(startTag),
    };
}

function isTS({attributes}) {
    const lang = attributes.find(isLang);
    
    return TS_LANGS.has(lang?.value?.value);
}

export const getPosition = ({line, column}, block) => ({
    line: block.line + line - 1,
    column: line === 1 ? block.column + column : column,
});

export const wrapCode = (original, code) => {
    const [lead] = /^\s*/.exec(original);
    const [trail] = /\s*$/.exec(original);
    const trimmed = code.trim();
    
    if (!trimmed)
        return lead;
    
    return `${lead}${trimmed}${trail}`;
};

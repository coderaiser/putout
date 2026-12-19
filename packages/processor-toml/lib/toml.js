import {isDeepStrictEqual} from 'node:util';
import {tryCatch} from 'try-catch';
import * as toml from '@decimalturn/toml-patch';
import {
    __toml,
    toJS,
    fromJS,
    isTOML,
} from '@putout/operator-json';

const isDetectBracketSpacing = (a) => /^\{\s/.test(a);
const {stringify, parse} = JSON;

export const files = ['*.toml'];

export const branch = (rawSource) => {
    const list = [];
    const [error, value] = tryCatch(toml.parse, rawSource);
    
    if (error)
        return [];
    
    const stringified = stringify(value, null, 4);
    const source = toJS(stringified, __toml);
    
    list.push({
        source,
        extension: 'json',
    });
    
    return list;
};

export const find = (rawSource) => {
    const [error] = tryCatch(toml.parse, rawSource);
    const places = parsePlaces({
        error,
    });
    
    return places;
};

const normalize = (a) => parse(stringify(a));
const sameData = (a, b) => isDeepStrictEqual(normalize(a), normalize(b));

export const detectBracketSpacing = (rawSource) => {
    const matches = rawSource.match(/\{[^{}]*\}/g) || [];
    const spaced = matches.filter(isDetectBracketSpacing);
    
    return spaced.length > matches.length - spaced.length;
};

export const merge = (rawSource, list) => {
    const [first] = list.filter(isTOML);
    const fixed = parse(fromJS(first, __toml));
    const original = toml.parse(rawSource);
    
    if (sameData(fixed, original))
        return rawSource;
    
    const newText = toml.patch(rawSource, fixed, {
        bracketSpacing: detectBracketSpacing(rawSource),
    });
    
    return rawSource ? newText : `${newText}\n`;
};

const parseMessage = (message) => message
    .split('\n')
    .pop();

function parsePlaces({error}) {
    if (!error)
        return [];
    
    const {
        message,
        line,
        column,
    } = error;
    
    const place = {
        message: parseMessage(message),
        rule: `toml-parse-error (toml)`,
        position: {
            line,
            column,
        },
    };
    
    return [place];
}

import {tryCatch} from 'try-catch';
import justKebabCase from 'just-kebab-case';
import yaml from 'yaml';
import {
    __yaml,
    __yaml_name,
    toJS,
    fromJS,
} from '@putout/operator-json';

const getStringifyDocumentCode = (documents) => (code, i) => stringifyDocument(code, documents[i]);
const isYaml = (a) => !a.indexOf(__yaml_name);
const parseRule = (a) => justKebabCase(a.replace('YAML', 'Yaml'));
const {stringify, parse} = JSON;

export const files = [
    '*.yml',
    '*.yaml',
];

export const branch = (rawSource) => {
    const [error, values] = tryCatch(parseAll, rawSource);
    
    if (error)
        return [];
    
    return values.map(createBranch);
};

export const find = (rawSource) => {
    const [error] = tryCatch(parseAll, rawSource);
    const places = parsePlaces({
        error,
    });
    
    return places;
};

export const merge = (rawSource, list) => {
    const documents = yaml.parseAllDocuments(rawSource);
    
    return list
        .filter(isYaml)
        .map(getStringifyDocumentCode(documents))
        .join('---\n');
};

function parseAll(rawSource) {
    const documents = yaml.parseAllDocuments(rawSource);
    
    if (!documents.length)
        return [null];
    
    return documents.map(parseDocument);
}

function parseDocument(document) {
    const [error] = document.errors;
    
    if (error)
        throw error;
    
    return document.toJS();
}

function createBranch(value) {
    const stringified = stringify(value, null, 2);
    const source = toJS(stringified, __yaml);
    
    return {
        source,
        extension: 'json',
    };
}

function stringifyDocument(code, document) {
    const source = fromJS(code, __yaml);
    const value = parse(source);
    
    if (value === null && !document?.contents?.source)
        return '';
    
    return yaml.stringify(value, null, {
        indent: 2,
        lineWidth: Infinity,
    });
}

function parseMessage(message) {
    const [first] = message.split('\n');
    return first.replace(/\sat.*/g, '');
}

function parsePlaces({error}) {
    if (!error)
        return [];
    
    const {message, linePos} = error;
    const [rule] = String(error).split(':');
    
    const place = {
        message: parseMessage(message),
        rule: `${parseRule(rule)} (yaml)`,
        position: parsePosition(linePos),
    };
    
    return [place];
}

function parsePosition(linePos) {
    const [{line, col}] = linePos;
    
    return {
        line,
        column: col,
    };
}

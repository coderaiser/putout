const OPERATOR = /^(===|==|~=|>=|<=|!=|>|<)/;
const REQUIREMENT = /^\s*([\dA-Za-z][\w.-]*)\s*(\[[^\]]*\])?\s*(.*?)\s*$/;

export const normalizeName = (name) => name
    .toLowerCase()
    .replaceAll(/[-_.]+/g, '-');

export const parseRequirement = (string) => {
    const index = string.indexOf(';');
    const head = index === -1 ? string : string.slice(0, index);
    const marker = string.slice(head.trimEnd().length);
    
    const [
        ,
        name,
        extras = '',
        spec,
    ] = REQUIREMENT.exec(head);
    
    return {
        name,
        extras,
        spec,
        marker: index === -1 ? '' : marker,
    };
};

export const isSameName = (string, name) => {
    const {name: current} = parseRequirement(string);
    
    return normalizeName(current) === normalizeName(name);
};

export const updateRequirement = (string, version, {exact} = {}) => {
    const {
        name,
        extras,
        spec,
        marker,
    } = parseRequirement(string);
    
    const [operator = '>='] = OPERATOR.exec(spec) || [];
    
    return `${name}${extras}${exact ? '==' : operator}${version}${marker}`;
};

export const createRequirement = (name, version, {exact} = {}) => {
    if (!version)
        return name;
    
    return `${name}${exact ? '==' : '>='}${version}`;
};

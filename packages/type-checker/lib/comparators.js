import {types} from '@putout/babel';

export const equal = (not, {type}, name) => not ? type !== name : type === name;

export const call = (fn, a, options) => {
    if (types[fn.name] === fn)
        return fn(a);
    
    return fn(a, options);
};

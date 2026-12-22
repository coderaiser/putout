import {types} from 'putout';
import {isComponentOptions} from '../is-component-options.js';

const {identifier} = types;

const HOOKS = {
    beforeDestroy: 'beforeUnmount',
    destroyed: 'unmounted',
};

export const report = ({from, to}) => `Use "${to}" instead of "${from}"`;

export const traverse = ({push}) => {
    const check = (path) => {
        const {key, computed} = path.node;
        
        if (computed || !HOOKS[key.name] || !isComponentOptions(path.parentPath))
            return;
        
        push({
            path,
            from: key.name,
            to: HOOKS[key.name],
        });
    };
    
    return {
        ObjectMethod: check,
        ObjectProperty: check,
    };
};

export const fix = ({path, to}) => {
    path.node.key = identifier(to);
    path.node.shorthand = false;
};

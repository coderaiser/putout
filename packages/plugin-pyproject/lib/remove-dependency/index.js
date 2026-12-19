import {operator} from 'putout';
import {getRequirements} from '../dependencies/index.js';
import {isSameName} from '../requirement/index.js';

const {__toml, remove} = operator;

export const report = (path) => `Remove '${path.node.value}'`;

export const fix = (path) => {
    remove(path);
};

export const traverse = ({push, options}) => ({
    [__toml](path) {
        const {name} = options;
        
        if (!name)
            return;
        
        const root = path.get('arguments.0');
        
        for (const current of getRequirements(root)) {
            if (isSameName(current.node.value, name))
                push(current);
        }
    },
});

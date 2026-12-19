import {operator} from 'putout';
import {getRequirements} from '../dependencies/index.js';
import {
    isSameName,
    updateRequirement,
} from '../requirement/index.js';

const {
    __toml,
    setLiteralValue,
} = operator;

export const report = ({path, value}) => `Update '${path.node.value}' to '${value}'`;

export const fix = ({path, value}) => {
    setLiteralValue(path, value);
};

export const traverse = ({push, options}) => ({
    [__toml](path) {
        const {
            name,
            version,
            exact,
        } = options;
        
        if (!name || !version)
            return;
        
        const root = path.get('arguments.0');
        
        for (const current of getRequirements(root)) {
            if (!isSameName(current.node.value, name))
                continue;
            
            const value = updateRequirement(current.node.value, version, {
                exact,
            });
            
            if (value === current.node.value)
                continue;
            
            push({
                path: current,
                value,
            });
        }
    },
});

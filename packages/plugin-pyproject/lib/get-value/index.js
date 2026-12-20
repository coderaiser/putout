import {operator} from 'putout';
import {getPath} from '../dependencies/index.js';

const {__toml, superTraverse} = operator;

export const report = ({value}) => value;

export const fix = () => {};

export const find = (ast, {push, options}) => {
    const keys = options.path || [];
    
    if (!keys.length)
        return;
    
    superTraverse(ast, {
        [__toml](root) {
            const valuePath = getPath(root.get('arguments.0'), keys);
            
            if (!valuePath)
                return;
            
            const value = JSON.stringify(JSON.parse(valuePath.toString()));
            
            push({
                path: valuePath,
                value,
            });
        },
    });
};

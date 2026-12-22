import {types, operator} from 'putout';
import {isComponentOptions} from '../is-component-options.js';

const {replaceWith} = operator;

const {
    callExpression,
    identifier,
    isImportExpression,
} = types;

export const report = () => `Use "defineAsyncComponent()" for async components`;

export const traverse = ({push}) => ({
    ArrowFunctionExpression: (path) => {
        const {body} = path.node;
        
        if (!isImportExpression(body))
            return;
        
        const components = path.parentPath.parentPath?.parentPath;
        
        if (components?.node.key?.name !== 'components' || !isComponentOptions(components.parentPath))
            return;
        
        push(path);
    },
});

export const fix = (path) => {
    replaceWith(path, callExpression(identifier('defineAsyncComponent'), [path.node]));
};

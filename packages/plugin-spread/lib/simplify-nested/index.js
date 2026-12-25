import {operator} from 'putout';

const {
    remove,
    insertAfter,
    createTypeChecker,
} = operator;

export const report = () => `Remove useless nested spread`;

export const fix = ({path, argPath}) => {
    const elements = argPath.get('elements');
    
    for (const element of elements.reverse())
        insertAfter(path, element.node);
    
    remove(path);
};

const isMatch = createTypeChecker([
    '-: parentPath -> CallExpression',
    '+: node.argument -> ArrayExpression',
]);

export const traverse = ({push}) => ({
    SpreadElement(path) {
        const argPath = path.get('argument');
        
        if (!isMatch(path))
            return;
        
        push({
            path,
            argPath,
        });
    },
});

import {types, operator} from 'putout';

const {
    insertAfter,
    remove,
    compare,
    getTemplateValues,
    createTypeChecker,
} = operator;

const {
    isIdentifier,
    isCallExpression,
} = types;

export const report = () => `Apply declarations order`;

export const fix = ({path, current}) => {
    const {node} = current;
    remove(current);
    insertAfter(path, node);
};

export const traverse = ({push}) => ({
    'const __a = __b': (path) => {
        const {__a, __b} = getTemplateValues(path, 'const __a = __b');
        
        if (!isIdentifier(__a))
            return;
        
        if (!isCallExpression(__b))
            return;
        
        const prev = path.getAllPrevSiblings();
        
        for (const current of prev.filter(isObjectDestructuring)) {
            const {__d} = getTemplateValues(current, 'const __c = __d');
            
            if (compare(__b, __d))
                push({
                    current,
                    path,
                });
        }
    },
});

const isObjectDestructuring = createTypeChecker([
    '-: -> !VariableDeclaration',
    '+: node.declarations.0.id -> ObjectPattern',
]);

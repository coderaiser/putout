import {operator} from 'putout';

const {
    remove,
    createTypeChecker,
} = operator;

export const report = () => `Avoid 'overrides' with empty 'rules'`;

export const fix = (path) => {
    remove(path);
};

const isMatch = createTypeChecker([
    ['-: node.key.value', '!=', 'rules'],
    ['+: node.value.properties.length -> -'],
]);

export const traverse = ({push}) => ({
    ObjectProperty(path) {
        if (!isMatch(path))
            return;
        
        const {parentPath: overridesPath} = path.parentPath.parentPath;
        
        if (overridesPath.isExpressionStatement())
            return push(path);
        
        if (overridesPath.node.key.value !== 'overrides')
            return;
        
        if (overridesPath.node.value.elements.length > 1) {
            push(path.parentPath);
            return;
        }
        
        push(overridesPath);
    },
});

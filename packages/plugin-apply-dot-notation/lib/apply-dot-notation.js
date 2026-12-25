import {types, operator} from 'putout';

const {createTypeChecker} = operator;

const {
    isValidIdentifier,
    identifier,
} = types;

export const report = ({value}) => {
    return `Use dot notation: '["${value}"]' -> '.${value}'`;
};

export const fix = ({value, path}) => {
    const {node} = path;
    
    node.property = identifier(value);
    node.computed = false;
};

const isMatch = createTypeChecker([
    ['-: node.property -> !StringLiteral'],
    ['+: node.property.value ->', isValidIdentifier],
]);

export const traverse = ({push}) => ({
    MemberExpression(path) {
        const {node} = path;
        const {property} = node;
        const {value} = property;
        
        if (!isMatch(path))
            return;
        
        push({
            path,
            value,
        });
    },
});

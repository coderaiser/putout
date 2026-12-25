import {operator} from 'putout';

const {
    setLiteralValue,
    createTypeChecker,
} = operator;

export const report = () => `Set 'column: 1' instead of 'column: 0'`;

export const fix = (path) => {
    setLiteralValue(path, 1);
};

const isMatch = createTypeChecker([
    ['-: node.value -> !NumericLiteral'],
    ['-: node.key -> !Identifier'],
    ['+: node.key.name', '=', 'column'],
]);

export const traverse = ({push}) => ({
    ObjectProperty(path) {
        const valuePath = path.get('value');
        
        if (!isMatch(path))
            return;
        
        if (!valuePath.node.value)
            push(valuePath);
    },
});

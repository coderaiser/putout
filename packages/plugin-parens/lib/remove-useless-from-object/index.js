import {operator} from 'putout';

const {createTypeChecker} = operator;

export const report = () => `Avoid useless parens around '{}'`;

export const fix = (path) => {
    path.node.extra = {
        parenthesized: false,
    };
};

const isMatch = createTypeChecker([
    '-: node.extra -> -',
    '+: node.extra.parenthesized -> +',
]);

export const traverse = ({push}) => ({
    ObjectExpression(path) {
        if (!isMatch(path))
            return;
        
        if (path.parentPath.isTSAsExpression())
            push(path);
    },
});

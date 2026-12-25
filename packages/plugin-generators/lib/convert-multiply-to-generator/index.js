import {types, operator} from 'putout';

const {
    insertAfter,
    replaceWith,
    getTemplateValues,
    createTypeChecker,
} = operator;

const {isStatement} = types;
const MULTIPLY = '__a * __b';

export const report = () => `Use 'if condition' instead of 'ternary expression'`;

export const fix = (path) => {
    const a = path.find(isStatement);
    const {__a, __b} = getTemplateValues(path, MULTIPLY);
    
    replaceWith(path, __a);
    insertAfter(a, __b);
    __b.generator = true;
};

const isMatch = createTypeChecker([
    '-: node.right -> !FunctionExpression',
    '+: node.right.id -> +',
]);

export const traverse = ({push}) => ({
    [MULTIPLY]: (path) => {
        if (!isMatch(path))
            return;
        
        push(path);
    },
});

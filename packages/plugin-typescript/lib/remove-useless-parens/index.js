import {operator} from 'putout';

const {
    hasParens,
    removeParens,
    createTypeChecker,
} = operator;

export const report = () => 'Avoid useless parens';

export const fix = (path) => {
    removeParens(path);
};

const isMatch = createTypeChecker([
    ['-: -> !', hasParens],
    ['+: parentPath -> !TSArrayType'],
]);

export const traverse = ({push}) => ({
    TSTypeReference(path) {
        if (!hasParens(path))
            return;
        
        push(path);
    },
    TSUnionType(path) {
        if (!isMatch(path))
            return;
        
        push(path);
    },
});

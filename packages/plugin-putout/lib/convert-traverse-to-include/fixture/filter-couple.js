export const traverse = ({push}) => ({
    Identifier(path) {
        if (x)
            return;
        
        push(path);
    },
    TSTypeAssertion(path) {
        push(path);
    },
});

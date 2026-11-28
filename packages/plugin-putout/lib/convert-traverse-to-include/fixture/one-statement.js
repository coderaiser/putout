export const traverse = ({push}) => ({
    Identifier(path) {
        push(path);
    },
});

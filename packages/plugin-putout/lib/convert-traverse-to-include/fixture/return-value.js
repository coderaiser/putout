export const traverse = ({push}) => ({
    Identifier(path) {
        if (x)
            return path.stop();
        
        push(path);
    },
});

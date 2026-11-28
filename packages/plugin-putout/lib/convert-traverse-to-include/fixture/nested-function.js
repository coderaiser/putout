export const traverse = ({push}) => ({
    Identifier(path) {
        const check = () => {
            return true;
        };
        
        if (!check())
            return;
        
        push(path);
    },
});

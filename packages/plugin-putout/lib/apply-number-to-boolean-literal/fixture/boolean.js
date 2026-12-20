const a = {
    BooleanLiteral(node) {
        return {
            value: Boolean(node.value),
        };
    },
};

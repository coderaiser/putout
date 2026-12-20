const a = {
    Identifier(node) {
        return {
            value: Number(Boolean(node.value)),
        };
    },
};

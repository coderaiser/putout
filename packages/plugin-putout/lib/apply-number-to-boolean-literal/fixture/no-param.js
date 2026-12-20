const a = {
    BooleanLiteral() {
        return {
            value: Number(Boolean(node.value)),
        };
    },
};

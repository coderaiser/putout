const a = {
    BooleanLiteral(node) {
        return {
            value: Number(Boolean(node.value)),
        };
    },
};

const b = {
    BooleanLiteral(path) {
        return {
            value: Number(Boolean(path.node.value)),
        };
    },
};

const a = {
    BooleanLiteral(node) {
        return {
            value: Number(node.value),
        };
    },
};

const b = {
    BooleanLiteral(path) {
        return {
            value: Number(path.node.value),
        };
    },
};

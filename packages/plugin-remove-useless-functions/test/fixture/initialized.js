const isLeft = (a) => a.left;

const checkers = {
    left: (node) => isLeft(node),
    right: (node) => isRight(node),
};

const getCheckers = () => ({
    top: (node) => isTop(node),
});

const isTop = (a) => a.top;

function isRight(a) {
    return a.right;
}

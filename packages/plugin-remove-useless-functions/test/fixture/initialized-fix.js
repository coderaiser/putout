const isLeft = (a) => a.left;

const checkers = {
    left: isLeft,
    right: isRight,
};

const getCheckers = () => ({
    top: isTop,
});

const isTop = (a) => a.top;

function isRight(a) {
    return a.right;
}

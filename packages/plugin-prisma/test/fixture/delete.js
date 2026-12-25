await prisma.user.delete({
    where: {
        id,
    },
});
const removed = (await prisma.vote.deleteMany({
    where: {
        postId,
    },
})).count;

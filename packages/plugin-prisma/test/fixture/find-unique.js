await prisma.vote.findUnique({
    where: {
        postId_voterId: {
            postId,
            voterId,
        },
    },
    include: {
        post: true,
    },
});
await prisma.user.findUniqueOrThrow({
    where: {
        id,
    },
    select: {
        email: true,
    },
});

await prisma.user.update({
    where: {
        id,
    },
    data: {
        views: {
            increment: 1,
        },
    },
});
await prisma.user.updateMany({
    data,
});

await prisma.user.update({
    where: {
        id,
    },
    data: {
        name,
    },
    include: {
        posts: true,
    },
});
await prisma.user.updateMany({
    where: {
        age: {
            lt: 18,
        },
    },
    data,
});

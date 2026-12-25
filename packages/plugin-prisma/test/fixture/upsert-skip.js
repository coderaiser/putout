await prisma.user.upsert({
    where: filter,
    create,
    update,
});
await prisma.user.upsert({
    where: {},
    create,
    update,
});
await prisma.user.upsert({
    where: {
        id: {
            gt: 1,
        },
        email,
    },
    create,
    update,
});
await prisma.user.upsert({
    where: {
        email,
    },
    create,
    update: {
        posts: {
            create: post,
        },
    },
});

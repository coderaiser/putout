await prisma.user.create({
    data: {
        posts: {
            create: post,
        },
    },
});
await prisma.user.createMany({
    data: [{
        tags: [{}],
    }],
});
await prisma.user.createMany({
    data,
    skipDuplicates: false,
});
const result = await prisma.user.createMany({
    data,
});
prisma.user.createMany({
    data,
});
log((await prisma.user.createMany({
    data,
})).length);

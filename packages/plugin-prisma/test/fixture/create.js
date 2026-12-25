await prisma.user.create({
    data: {
        email,
        tags: ['a'],
    },
    select: {
        id: true,
    },
});
await prisma.user.create({
    data,
});
await prisma.user.createMany({
    data: users,
});
const {count} = await run();
const total = (await prisma.user.createMany({
    data: [{
        email,
    }],
    skipDuplicates: true,
})).count;

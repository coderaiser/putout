await prisma.user.findFirst({
    where: {
        email,
    },
    orderBy: {
        id: 'desc',
    },
});
await prisma.user.findFirstOrThrow();

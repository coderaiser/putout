await prisma.user.upsert({
    where: {
        email,
    },
    create: {
        email,
        name,
    },
    update: {
        name,
    },
});

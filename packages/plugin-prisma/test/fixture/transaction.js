await prisma.$transaction(async (tx) => {
    await tx.user.create({
        data: {
            email,
        },
    });
});

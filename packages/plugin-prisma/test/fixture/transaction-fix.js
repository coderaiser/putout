await prisma.transaction(async (tx) => {
    await tx.orm.public.User.create({
        email,
    });
});

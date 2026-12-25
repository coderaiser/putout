await prisma
    .orm
    .public
    .User
    .where({
        email,
    })
    .orderBy((u) => u.id.desc())
    .first();
await prisma.orm.public.User.firstOrThrow();

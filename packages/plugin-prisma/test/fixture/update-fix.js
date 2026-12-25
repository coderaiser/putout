await prisma
    .orm
    .public
    .User
    .where({
        id,
    })
    .include('posts')
    .updateFirst({
        name,
    });
await prisma
    .orm
    .public
    .User
    .where((u) => u.age.lt(18))
    .updateAndCount(data);

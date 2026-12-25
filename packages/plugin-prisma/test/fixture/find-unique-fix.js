await prisma
    .orm
    .public
    .Vote
    .where({
        postId,
        voterId,
    })
    .include('post')
    .first();
await prisma
    .orm
    .public
    .User
    .where({
        id,
    })
    .select('email')
    .firstOrThrow();

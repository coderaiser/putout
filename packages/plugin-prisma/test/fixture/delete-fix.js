await prisma
    .orm
    .public
    .User
    .where({
        id,
    })
    .deleteFirst();
const removed = await prisma
    .orm
    .public
    .Vote
    .where({
        postId,
    })
    .deleteAndCount();

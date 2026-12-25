const users = await prisma.user.findMany();
const posts = await this.prisma.blogPost.findMany({
    where: {
        boardId: board.id,
        age: {
            gt: 18,
            lte: max,
        },
        name: {
            contains: 'ali',
            mode: 'insensitive',
        },
        title: {
            startsWith: 'a',
        },
        slug: {
            endsWith: 'z',
        },
        deletedAt: {
            equals: null,
        },
        bannedAt: {
            not: null,
        },
        role: {
            not: 'admin',
        },
        status: {
            equals: status,
        },
        id: {
            in: ids,
            notIn: banned,
            gte: 1,
            lt: 100,
        },
    },
    select: {
        id: true,
        title: true,
    },
    orderBy: [{
        createdAt: 'desc',
    }, {
        id: 'asc',
    }],
    distinct: ['title'],
    skip: 10,
    take: 20,
});
const next = await prisma.post.findMany({
    include: {
        author: true,
        votes: true,
    },
    orderBy: {
        id: 'asc',
    },
    distinct: 'title',
    cursor: {
        id: lastId,
    },
    skip: 1,
});

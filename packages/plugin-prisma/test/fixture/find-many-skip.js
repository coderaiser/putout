prisma.user.findMany(args);
prisma.user.findMany(first, second);
prisma.user.findMany({
    ...options,
});
prisma.user.findMany({
    relationLoadStrategy: 'join',
});
prisma.user.findMany({
    where: filter,
});
prisma.user.findMany({
    where: {
        OR: [a, b],
    },
});
prisma.user.findMany({
    where: {
        tags: ['a'],
    },
});
prisma.user.findMany({
    where: {
        posts: {
            some: {},
        },
    },
});
prisma.user.findMany({
    where: {
        author: {},
    },
});
prisma.user.findMany({
    where: {
        a_b: {
            a: {},
            b: 1,
        },
    },
});
prisma.user.findMany({
    where: {
        name: {
            contains: term,
        },
    },
});
prisma.user.findMany({
    where: {
        name: {
            contains: '100%',
        },
    },
});
prisma.user.findMany({
    where: {
        name: {
            equals: 'a',
            mode: 'insensitive',
        },
    },
});
prisma.user.findMany({
    where: {
        data: {
            equals: {},
        },
    },
});
prisma.user.findMany({
    include: {
        _count: true,
    },
});
prisma.user.findMany({
    select: {
        posts: {},
    },
});
prisma.user.findMany({
    select: {},
});
prisma.user.findMany({
    orderBy: {
        posts: {
            _count: 'desc',
        },
    },
});
prisma.user.findMany({
    orderBy: {
        a: 'asc',
        b: 'asc',
    },
});
prisma.user.findMany({
    orderBy: order,
});
prisma.user.findMany({
    distinct: fields,
});
prisma.user.findMany({
    distinct: [field],
});
prisma.user.findMany({
    cursor: {
        id,
    },
});
prisma.user.findMany({
    cursor: {
        id,
    },
    skip: 1,
});
prisma.user.findMany({
    cursor: {
        id,
    },
    orderBy: {
        name: 'asc',
    },
    skip: 1,
});
prisma[model].findMany();
prisma.$user.findMany();
prisma.orm.findMany();
db.user.findMany();
this.db.user.findMany();
app.prisma.user.findMany();
prisma.findMany();
findMany();
prisma.user.run();
prisma.user.findMany({
    where: {
        age: {
            ...filter,
        },
    },
});
prisma.user.findMany({
    [key]: value,
});

class Repository {
    #user;
    
    find() {
        return prisma.#user.findMany();
    }
}

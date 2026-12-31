const total = (await prisma.orm.public.User.aggregate((u) => ({
    total: u.count(),
}))).total;
const active = (await this
    .prisma
    .orm
    .public
    .BlogPost
    .where({
        active: true,
    })
    .aggregate((b) => ({
        total: b.count(),
    }))).total;

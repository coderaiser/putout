await prisma
    .orm
    .public
    .User
    .select('id')
    .create({
        email,
        tags: ['a'],
    });
await prisma.orm.public.User.create(data);
await prisma.orm.public.User.createAndCount(users);
const {count} = await run();

const total = await prisma.orm.public.User.createAndCount([{
    email,
}], {
    onConflict: 'skip',
});

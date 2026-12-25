await prisma.orm.public.User.upsert({
    create: {
        email,
        name,
    },
    update: {
        name,
    },
    conflictOn: ['email'],
});

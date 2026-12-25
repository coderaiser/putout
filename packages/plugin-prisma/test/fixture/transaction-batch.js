await prisma.$transaction([
    prisma.user.findMany(),
]);

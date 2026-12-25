await db.$transaction(async (tx) => {
    await tx.user.findMany();
});
await prisma.$transaction(run, options);
await tx.user.findMany();
await run(async (tx) => await tx.user.findMany());
await prisma.run(async (tx) => await tx.user.findMany());
const run = async () => await tx.user.findMany();

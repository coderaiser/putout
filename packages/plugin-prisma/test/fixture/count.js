const total = await prisma.user.count();
const active = await this.prisma.blogPost.count({
    where: {
        active: true,
    },
});

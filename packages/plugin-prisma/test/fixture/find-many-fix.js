const users = await prisma.orm.public.User.all();
const posts = await this
    .prisma
    .orm
    .public
    .BlogPost
    .where({
        boardId: board.id,
    })
    .where((b) => b.age.gt(18))
    .where((b) => b.age.lte(max))
    .where((b) => b.name.ilike('%ali%'))
    .where((b) => b.title.like('a%'))
    .where((b) => b.slug.like('%z'))
    .where((b) => b.deletedAt.isNull())
    .where((b) => b.bannedAt.isNotNull())
    .where((b) => b.role.neq('admin'))
    .where((b) => b.status.eq(status))
    .where((b) => b.id.in(ids))
    .where((b) => b.id.notIn(banned))
    .where((b) => b.id.gte(1))
    .where((b) => b.id.lt(100))
    .select('id', 'title')
    .orderBy([(b) => b.createdAt.desc(), (b) => b.id.asc()])
    .distinct('title')
    .offset(10)
    .limit(20)
    .all();

const next = await prisma
    .orm
    .public
    .Post
    .include('author')
    .include('votes')
    .orderBy((p) => p.id.asc())
    .distinct('title')
    .cursor({
        id: lastId,
    })
    .all();

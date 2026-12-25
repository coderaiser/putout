# @putout/plugin-prisma [![NPM version][NPMIMGURL]][NPMURL]

[NPMIMGURL]: https://img.shields.io/npm/v/@putout/plugin-prisma.svg?style=flat&longCache=true
[NPMURL]: https://npmjs.org/package/@putout/plugin-prisma "npm"

> Prisma 8 describes your models as a contract.
>
> (c) [Upgrade to Prisma 8](https://www.prisma.io/docs/guides/upgrade-prisma-orm/postgresql#2-create-the-contract-from-your-schema)

🐊[**Putout**](https://github.com/coderaiser/putout) plugin adds ability to migrate code from **Prisma** 6 and 7 to [**Prisma 8**](https://www.prisma.io/docs/guides/upgrade-prisma-orm/postgresql) with **PostgreSQL**.

## Install

```
npm i putout @putout/plugin-prisma -D
```

## Rules

- ✅ [convert-client](#convert-client);
- ✅ [convert-connection](#convert-connection);
- ✅ [convert-count](#convert-count);
- ✅ [convert-create](#convert-create);
- ✅ [convert-delete](#convert-delete);
- ✅ [convert-find-first](#convert-find-first);
- ✅ [convert-find-many](#convert-find-many);
- ✅ [convert-find-unique](#convert-find-unique);
- ✅ [convert-transaction](#convert-transaction);
- ✅ [convert-update](#convert-update);
- ✅ [convert-upsert](#convert-upsert);

## Config

```json
{
    "rules": {
        "prisma/convert-client": "on",
        "prisma/convert-connection": "on",
        "prisma/convert-count": "on",
        "prisma/convert-create": "on",
        "prisma/convert-delete": "on",
        "prisma/convert-find-first": "on",
        "prisma/convert-find-many": "on",
        "prisma/convert-find-unique": "on",
        "prisma/convert-transaction": "on",
        "prisma/convert-update": "on",
        "prisma/convert-upsert": "on"
    }
}
```

Queries are converted when the client is called `prisma`, `this.prisma`, or `tx` inside a transaction. Models are expected in the `public` schema. Code that reshapes a result, like `_count`, is left as is.

## convert-client

> Create a client with `postgres(...)` or `mongo(...)`, then read and write your models through `db.orm`.
>
> (c) [Setting up the client](https://www.prisma.io/docs/orm/reference/orm-client#setting-up-the-client)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/7904b8868ef6fd9c854090b6a746de0b/f64c3acc276e7ed189ad557953f25dff0b376949).

Works when `PrismaClient` is created without options. The contract is read from `./prisma/contract.json`, so run `prisma contract emit` first. In **TypeScript** add the type: `contractFromJson<Contract>(contractJson)`.

### ❌ Example of incorrect code

```js
import {PrismaClient} from '@prisma/client';

const prisma = new PrismaClient();
```

### ✅ Example of correct code

```js
import postgres from '@prisma/orm-postgres/runtime';
import {contractFromJson} from '@prisma/orm-postgres/static';
import contractJson from './prisma/contract.json' with {
    type: 'json',
};

const prisma = postgres({
    contract: contractFromJson(contractJson),
    url: process.env.DATABASE_URL,
});
```

## convert-connection

> Create `db` once per process, and close it with `await db.close()` when the process shuts down.
>
> (c) [Setting up the client](https://www.prisma.io/docs/orm/reference/orm-client#setting-up-the-client)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/549c79e556627fa774cd24bd16c0f991/50ecc9d678cdc1b20152163392cf1f43a8aea7fd).

### ❌ Example of incorrect code

```js
await prisma.$connect();
await prisma.$disconnect();
```

### ✅ Example of correct code

```js
await prisma.connect();
await prisma.close();
```

## convert-count

> `count()` counts rows and returns a number, `0` when no rows match.
>
> (c) [aggregate()](https://www.prisma.io/docs/orm/reference/orm-client#aggregate)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/dbef792482293519a3522bac77b51717/8ede03232f6ac75269de224bb5f5dc55bfa1cb6b).

### ❌ Example of incorrect code

```js
const total = await prisma.user.count();
```

### ✅ Example of correct code

```js
const {total} = await prisma.orm.public.User.aggregate((u) => ({
    total: u.count(),
}));
```

## convert-create

> `create(...)` takes the fields of the record directly, with no `data:` wrapper
>
> (c) [Transactions](https://www.prisma.io/docs/orm/fundamentals/transactions)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/ab6e534b245d32b9c28ad4cae068f37d/c2bed6427e291a21232227dd810eb43e1dd6bbca).

Nested writes are left as is.

### ❌ Example of incorrect code

```js
await prisma.user.create({
    data: {
        email,
    },
});

await prisma.user.createMany({
    data: users,
});
```

### ✅ Example of correct code

```js
await prisma.orm.public.User.create({
    email,
});

await prisma.orm.public.User.createAndCount(users);
```

## convert-delete

> Remove the first row the filter matches and return it, or `null` if none matches.
>
> (c) [deleteFirst()](https://www.prisma.io/docs/orm/reference/orm-client#deletefirst)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/d7233f4539237067a246fa90757a19dc/2feb0f05ce22b9f066bcfb069bd9e187d9c53a5a).

`delete()` of **Prisma 7** throws when nothing matches, `deleteFirst()` returns `null`.

### ❌ Example of incorrect code

```js
await prisma.user.delete({
    where: {
        id,
    },
});
```

### ✅ Example of correct code

```js
await prisma
    .orm
    .public
    .User
    .where({
        id,
    })
    .deleteFirst();
```

## convert-find-first

> Resolve the query to the first matching row, or `null` if none matches.
>
> (c) [first()](https://www.prisma.io/docs/orm/reference/orm-client#first)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/4bf192df6c445d87832a7c0ca79495fd/95e1052824611451354c883712dacb0bdffb293e).

### ❌ Example of incorrect code

```js
await prisma.user.findFirst({
    where: {
        email,
    },
});
```

### ✅ Example of correct code

```js
await prisma
    .orm
    .public
    .User
    .where({
        email,
    })
    .first();
```

## convert-find-many

> A query is a chain of calls that you `await` as a whole.
>
> (c) [Queries](https://www.prisma.io/docs/orm/coming-from-prisma-orm-7#queries)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/81bc4fe1502b433f96615f986fc142e3/65c12e09ac35eabb94e30ae9a7efc981d4d14337).

A filter value of `undefined` is an error in **Prisma 8**, check [Optional filters](https://www.prisma.io/docs/orm/fundamentals/optional-filters).

### ❌ Example of incorrect code

```js
await prisma.user.findMany({
    where: {
        age: {
            gt: 18,
        },
    },
    orderBy: {
        createdAt: 'desc',
    },
    take: 10,
});
```

### ✅ Example of correct code

```js
await prisma
    .orm
    .public
    .User
    .where((u) => u.age.gt(18))
    .orderBy((u) => u.createdAt.desc())
    .limit(10)
    .all();
```

## convert-find-unique

> Restrict a query to rows matching a filter.
>
> (c) [where()](https://www.prisma.io/docs/orm/reference/orm-client#where)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/98af304dc1dcd2a2a28f80c426b69f0d/3311b45ec4ec9e7dd37712b551cfee16992ec9af).

### ❌ Example of incorrect code

```js
await prisma.vote.findUnique({
    where: {
        postId_voterId: {
            postId,
            voterId,
        },
    },
});
```

### ✅ Example of correct code

```js
await prisma
    .orm
    .public
    .Vote
    .where({
        postId,
        voterId,
    })
    .first();
```

## convert-transaction

> Run several writes as one unit with `db.transaction(...)`: they all commit together, or they all roll back.
>
> (c) [Transactions](https://www.prisma.io/docs/orm/fundamentals/transactions)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/752950a34ac62271d66817c3ba77d80f/eafd317d55d7d8c9e80383d0df7d1468e7dc3c49).

The array form of `$transaction()` is left as is.

### ❌ Example of incorrect code

```js
await prisma.$transaction(async (tx) => {
    await run(tx);
});
```

### ✅ Example of correct code

```js
await prisma.transaction(async (tx) => {
    await run(tx);
});
```

## convert-update

> Update the first row the filter matches and return it, or `null` if none matches.
>
> (c) [updateFirst()](https://www.prisma.io/docs/orm/reference/orm-client#updatefirst)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/d0a50a849fb94b326f7470b57f9acbbd/f33c58ef742fa94d53b4582681ad3c09140641d6).

`update()` of **Prisma 7** throws when nothing matches, `updateFirst()` returns `null`.

### ❌ Example of incorrect code

```js
await prisma.user.update({
    where: {
        id,
    },
    data: {
        name,
    },
});
```

### ✅ Example of correct code

```js
await prisma
    .orm
    .public
    .User
    .where({
        id,
    })
    .updateFirst({
        name,
    });
```

## convert-upsert

> On PostgreSQL, `conflictOn` decides which row counts as already existing.
>
> (c) [upsert()](https://www.prisma.io/docs/orm/reference/orm-client#upsert)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/3ac6262ad9e145bb67c19f128a0097d2/132d8d8b414bfb3d76c5d63a1f0ada11a85600de).

### ❌ Example of incorrect code

```js
await prisma.user.upsert({
    where: {
        email,
    },
    create: {
        email,
    },
    update: {
        name,
    },
});
```

### ✅ Example of correct code

```js
await prisma.orm.public.User.upsert({
    create: {
        email,
    },
    update: {
        name,
    },
    conflictOn: ['email'],
});
```

## License

MIT

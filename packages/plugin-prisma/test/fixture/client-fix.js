import postgres from '@prisma/orm-postgres/runtime';
import {contractFromJson} from '@prisma/orm-postgres/static';
import contractJson from './prisma/contract.json' with {
    type: 'json',
};

const prisma = postgres({
    contract: contractFromJson(contractJson),
    url: process.env.DATABASE_URL,
});

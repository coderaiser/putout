import * as convertClient from './convert-client/index.js';
import * as convertConnection from './convert-connection/index.js';
import * as convertCount from './convert-count/index.js';
import * as convertCreate from './convert-create/index.js';
import * as convertDelete from './convert-delete/index.js';
import * as convertFindFirst from './convert-find-first/index.js';
import * as convertFindMany from './convert-find-many/index.js';
import * as convertFindUnique from './convert-find-unique/index.js';
import * as convertTransaction from './convert-transaction/index.js';
import * as convertUpdate from './convert-update/index.js';
import * as convertUpsert from './convert-upsert/index.js';

export const rules = {
    'convert-client': convertClient,
    'convert-connection': convertConnection,
    'convert-count': convertCount,
    'convert-create': convertCreate,
    'convert-delete': convertDelete,
    'convert-find-first': convertFindFirst,
    'convert-find-many': convertFindMany,
    'convert-find-unique': convertFindUnique,
    'convert-transaction': convertTransaction,
    'convert-update': convertUpdate,
    'convert-upsert': convertUpsert,
};

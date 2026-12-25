import * as convertClient from './convert-client/index.js';
import * as convertConnection from './convert-connection/index.js';
import * as convertFindFirst from './convert-find-first/index.js';
import * as convertFindMany from './convert-find-many/index.js';

export const rules = {
    'convert-client': convertClient,
    'convert-connection': convertConnection,
    'convert-find-first': convertFindFirst,
    'convert-find-many': convertFindMany,
};

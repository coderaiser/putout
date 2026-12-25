import * as convertClient from './convert-client/index.js';
import * as convertConnection from './convert-connection/index.js';
import * as convertFindMany from './convert-find-many/index.js';

export const rules = {
    'convert-client': convertClient,
    'convert-connection': convertConnection,
    'convert-find-many': convertFindMany,
};

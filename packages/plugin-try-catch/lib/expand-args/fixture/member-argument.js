import {parse} from 'parser';

const run = () => parse(options.source);

export const read = (block) => tryCatch(run);

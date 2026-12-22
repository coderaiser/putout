import {parse} from 'parser';

const run = (css) => parse(css);

export const read = (block) => tryCatch(run, block.source);

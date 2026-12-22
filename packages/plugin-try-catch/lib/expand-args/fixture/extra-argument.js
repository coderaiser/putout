import {parse} from 'parser';

const run = () => parse();

export const read = (block) => tryCatch(run, block);

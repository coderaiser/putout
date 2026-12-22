import {parse} from 'parser';

const run = ({source}) => parse(source);

export const read = (block) => tryCatch(run, block);

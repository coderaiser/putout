import {parse} from 'parser';

const run = () => parse(convert(css));

export const read = (block) => tryCatch(run);

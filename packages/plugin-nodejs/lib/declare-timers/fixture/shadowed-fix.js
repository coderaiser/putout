import {setTimeout} from 'node:timers';

const run = (setTimeout) => setTimeout(() => {});

setTimeout(() => {}, 100);

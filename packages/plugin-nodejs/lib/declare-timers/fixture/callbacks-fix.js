import {setTimeout} from 'node:timers';
import {setImmediate} from 'node:timers';

export const run = (done) => {
    setTimeout(() => done('late'), 100);
    setImmediate(function() {
        done();
    });
};

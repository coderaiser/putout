import {setTimeout} from 'node:timers/promises';
import {setInterval} from 'node:timers/promises';

await setTimeout(1000);

for await (const tick of setInterval(1000))
    console.log(tick);

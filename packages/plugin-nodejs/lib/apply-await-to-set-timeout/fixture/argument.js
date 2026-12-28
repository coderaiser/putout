import a from 'a';

await run(setTimeout);
await new Promise((resolve) => setTimeout(resolve, 100));

import a from 'a';

await new Promise((resolve) => setTimeout(resolve, 100));
await new Promise((r) => setTimeout(r, ms));

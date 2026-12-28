import a from 'a';

const setTimeout = () => {};
await new Promise((resolve) => setTimeout(resolve, 100));

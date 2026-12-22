import a from 'a';

const require = createRequire(import.meta.url);
console.log(require(a), require(a));

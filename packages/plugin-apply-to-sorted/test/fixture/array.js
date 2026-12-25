[...Object.keys(a)].sort(byLevel);
[...Object.values(a)].sort(byLevel);

const list = ['b', 'a'];
[...list].sort(byLevel);

const names = Object.keys(a);
[...names].sort(byLevel);

const fn = (items) => [...items].sort(byLevel);

[...missing].sort(byLevel);
[...this.list].sort(byLevel);

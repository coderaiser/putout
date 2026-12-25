Object
    .keys(a)
    .toSorted(byLevel);
Object
    .values(a)
    .toSorted(byLevel);

const list = ['b', 'a'];
list.toSorted(byLevel);

const names = Object.keys(a);
names.toSorted(byLevel);

const fn = (items) => items.toSorted(byLevel);

missing.toSorted(byLevel);
this.list.toSorted(byLevel);

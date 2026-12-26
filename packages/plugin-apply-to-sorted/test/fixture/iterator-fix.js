const g = new Map();
Array
    .from(g.values())
    .toSorted(byLevel);
Array
    .from(g.keys())
    .toSorted(byLevel);
Array
    .from(findSteps('a'))
    .toSorted(byLevel);
Array
    .from(new Set(a))
    .toSorted(byLevel);

const set = new Set();
Array
    .from(set)
    .toSorted(byLevel);

const entries = g.entries();
Array
    .from(entries)
    .toSorted(byLevel);

const links = document.querySelectorAll('a');
Array
    .from(links)
    .toSorted(byLevel);

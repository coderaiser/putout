const g = new Map();
[...g.values()].sort(byLevel);
[...g.keys()].sort(byLevel);
[...findSteps('a')].sort(byLevel);
[...new Set(a)].sort(byLevel);

const set = new Set();
[...set].sort(byLevel);

const entries = g.entries();
[...entries].sort(byLevel);

const links = document.querySelectorAll('a');
[...links].sort(byLevel);

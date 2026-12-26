const g = new Map();
Array
    .from(g.values())
    .toReversed();
Array
    .from(g.keys())
    .toReversed();
Array
    .from(findSteps('a'))
    .toReversed();
Array
    .from(new Set(a))
    .toReversed();

const set = new Set();
Array
    .from(set)
    .toReversed();

const entries = g.entries();
Array
    .from(entries)
    .toReversed();

const links = document.querySelectorAll('a');
Array
    .from(links)
    .toReversed();

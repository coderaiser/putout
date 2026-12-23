const fn = (source) => parse(source, {
    [key]: 1,
});

tryCatch(fn, source);

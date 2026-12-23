const fn = (source) => parse(source, {
    ...options,
});

tryCatch(fn, source);

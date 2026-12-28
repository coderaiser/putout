const f = ([name, {aliases, ...values}]) => ({
    name,
    ...values,
});

f();

const f = async () => {
    const [, x] = await tryToCatch(get);
    use(x);
};

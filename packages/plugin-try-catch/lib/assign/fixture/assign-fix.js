const f = async () => {
    const [e, x] = await tryToCatch(get);
    
    if (e) {
        log(e);
        return;
    }
    
    use(x);
};

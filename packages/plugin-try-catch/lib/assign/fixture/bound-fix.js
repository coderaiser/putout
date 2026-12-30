const f = async () => {
    const error = 1;
    const [_error, x] = await tryToCatch(get);
    
    if (_error) {
        fail();
    }
};

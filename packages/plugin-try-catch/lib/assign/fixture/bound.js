const f = async () => {
    const error = 1;
    let x;
    
    try {
        x = await get();
    } catch {
        fail();
    }
};

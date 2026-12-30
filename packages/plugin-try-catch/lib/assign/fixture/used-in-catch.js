const f = async () => {
    let x;
    
    try {
        x = await get();
    } catch {
        log(x);
    }
};

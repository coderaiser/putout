const f = async () => {
    let x;
    
    try {
        x = await get();
    } catch(e) {
        log(e);
        return;
    }
    
    use(x);
};

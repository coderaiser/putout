const f = async () => {
    let x;
    
    try {
        x = await get();
    } catch {}
    
    use(x);
};

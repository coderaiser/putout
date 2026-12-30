const f = async () => {
    let x = 1;
    
    try {
        x = await get();
    } catch {}
};

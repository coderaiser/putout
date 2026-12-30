const f = async () => {
    let x;
    
    try {
        x = await get();
    } finally {
        close();
    }
};

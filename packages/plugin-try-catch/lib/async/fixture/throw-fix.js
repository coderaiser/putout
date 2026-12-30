const f = async () => {
    const [error] = await tryToCatch(enter);
    
    if (error) {
        throw error;
    }
    
    return;
};

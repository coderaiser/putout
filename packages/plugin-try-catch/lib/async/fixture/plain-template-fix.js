const f = async () => {
    const [error] = await tryToCatch(enter);
    
    if (error) {
        log(error);
        return;
    }
    
    return `ok`;
};

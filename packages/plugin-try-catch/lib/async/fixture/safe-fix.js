const f = async () => {
    const result = 1;
    let done;
    const [error] = await tryToCatch(enter);
    
    if (error) {
        log(error);
        return;
    }
    
    done = true;
    done = result;
    
    return 'ok';
};

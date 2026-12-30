const f = async () => {
    const result = 1;
    let done;
    
    try {
        await enter();
        done = true;
        done = result;
        return 'ok';
    } catch(error) {
        log(error);
        return;
    }
};

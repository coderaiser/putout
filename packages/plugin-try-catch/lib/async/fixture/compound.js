const f = async () => {
    let done = 0;
    try {
        await enter();
        done += 1;
    } catch(error) {
        log(error);
        return;
    }
};

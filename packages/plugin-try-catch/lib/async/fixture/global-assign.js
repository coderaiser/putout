const f = async () => {
    try {
        await enter();
        done = true;
    } catch(error) {
        log(error);
        return;
    }
};

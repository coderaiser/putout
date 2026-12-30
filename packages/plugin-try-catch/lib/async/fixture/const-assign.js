const f = async () => {
    const done = false;
    try {
        await enter();
        done = true;
    } catch(error) {
        log(error);
        return;
    }
};

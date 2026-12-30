const f = async () => {
    try {
        await enter();
        return;
    } catch(error) {
        log(error);
        return;
    }
};

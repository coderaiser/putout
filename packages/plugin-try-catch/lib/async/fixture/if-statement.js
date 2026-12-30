const f = async () => {
    try {
        await enter();
        if (a) {}
    } catch(error) {
        log(error);
        return;
    }
};

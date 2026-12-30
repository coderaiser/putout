const f = async () => {
    try {
        await enter();
        next();
    } catch(error) {
        log(error);
        return;
    }
};

const f = async () => {
    try {
        await enter();
        return result;
    } catch(error) {
        log(error);
        return;
    }
};

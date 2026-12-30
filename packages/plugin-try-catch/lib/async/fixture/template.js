const f = async () => {
    try {
        await enter();
        return `${next()}`;
    } catch(error) {
        log(error);
        return;
    }
};

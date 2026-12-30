const f = async () => {
    try {
        await enter();
        return `ok`;
    } catch(error) {
        log(error);
        return;
    }
};

const f = async () => {
    try {
        await enter();
        return;
    } catch(error) {
        throw error;
    }
};

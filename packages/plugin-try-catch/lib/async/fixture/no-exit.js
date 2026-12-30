try {
    await enter();
    next();
} catch(error) {
    log(error);
}

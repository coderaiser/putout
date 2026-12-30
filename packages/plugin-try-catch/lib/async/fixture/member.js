try {
    await navigator.mediaDevices.getUserMedia(options);
} catch(error) {
    log(error);
}

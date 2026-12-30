const [error] = await tryToCatch(() => navigator.mediaDevices.getUserMedia(options));

if (error) {
    log(error);
}

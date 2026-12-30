const f = async () => {
    const [error, stream] = await tryToCatch(() => navigator.mediaDevices.getUserMedia(options));
    
    if (error) {
        fail();
        return;
    }
    
    stream?.getTracks().forEach(stop);
};

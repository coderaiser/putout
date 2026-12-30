const f = async () => {
    let stream;
    
    try {
        stream = await navigator.mediaDevices.getUserMedia(options);
    } catch {
        fail();
        return;
    } finally {
        stream?.getTracks().forEach(stop);
    }
};

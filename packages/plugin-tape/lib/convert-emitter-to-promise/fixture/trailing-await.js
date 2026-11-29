test('hello world', async (t) => {
    emitter.on('connection', (socket) => {
        socket.on('data', () => {
            t.end();
        });
    });
    
    await listen(server);
    await send(url);
});

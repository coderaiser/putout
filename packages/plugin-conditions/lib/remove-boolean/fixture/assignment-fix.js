class Server {
    constructor(options) {
        this.secure = Boolean(options.secure);
        this.verbose = Boolean(options.verbose);
    }
}

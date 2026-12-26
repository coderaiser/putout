class A extends Base {
    constructor(a, b) {
        super(a, b);
    }
}

class B extends Base {
    constructor(a, ...args) {
        super(a, ...args);
    }
}

class C extends Base {
    constructor() {
        super(...arguments);
    }
}

@Injectable()
export class A {
    constructor(private b: B) {}
    
    run() {
        const self = this;
        return self.b;
    }
}

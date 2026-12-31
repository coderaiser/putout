@Injectable()
export class A {
    constructor(private b: B) {}
    
    run() {
        const {b} = this;
        return b;
    }
}

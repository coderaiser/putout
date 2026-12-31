@Injectable()
export class A {
    constructor(private b: B) {}
    
    run() {
        return this[name];
    }
}

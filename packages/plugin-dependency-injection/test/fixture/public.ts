@Injectable()
export class A {
    constructor(public b: B, protected c: C, readonly d: D, e: E) {}
    
    run() {
        
    }
}

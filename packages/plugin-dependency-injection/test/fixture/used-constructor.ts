@Injectable()
export class A {
    constructor(private b: B) {b.init();}
    
    run() {
        
    }
}

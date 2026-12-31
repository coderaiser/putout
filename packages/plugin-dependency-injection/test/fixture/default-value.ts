@Injectable()
export class A {
    constructor(private b: B = new B()) {}
}

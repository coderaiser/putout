@Controller()
export class IconController {
    constructor(
        @Inject(IconService) private readonly iconService: IconService,
    ) {}
    
    get() {
        return this.iconService.get();
    }
}

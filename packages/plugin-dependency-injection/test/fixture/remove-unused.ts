@Controller()
export class IconController {
    constructor(
        @Inject(IconService) private readonly iconService: IconService,
        @Inject(SeasonService) private readonly seasonService: SeasonService,
    ) {}
    
    get() {
        return this.iconService.get();
    }
}

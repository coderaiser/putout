# @putout/plugin-dependency-injection [![NPM version][NPMIMGURL]][NPMURL]

[NPMIMGURL]: https://img.shields.io/npm/v/@putout/plugin-dependency-injection.svg?style=flat&longCache=true
[NPMURL]: https://npmjs.org/package/@putout/plugin-dependency-injection "npm"

🐊[**Putout**](https://github.com/coderaiser/putout) plugin for constructor dependency injection. *Not Bundled*.

It works with the syntax of:

- [Angular](https://angular.dev/)
- [Nest.js](https://nestjs.com/)
- [InversifyJS](https://inversify.io/)
- [tsyringe](https://github.com/microsoft/tsyringe)
- [TypeDI](https://github.com/typestack/typedi)

## Install

```
npm i putout @putout/plugin-dependency-injection -D
```

## Rules

- ✅ [remove-unused](#remove-unused);

## Config

```json
{
    "rules": {
        "dependency-injection/remove-unused": "on"
    },
    "plugins": ["dependency-injection"]
}
```

## remove-unused

Remove `private` constructor injections that a decorated class never uses.
Checkout in 🐊[**Putout Editor](https://putout.cloudcmd.io/#/gist/9b3e5b32ffc12e1fcde4432a7ffeac2e/a9d53ea762c0b5d02bd5b8b9f57a2ee3e08cfb5b).

### ❌ Example of incorrect code

```ts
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
```

### ✅ Example of correct code

```ts
@Controller()
export class IconController {
    constructor(
        @Inject(IconService) private readonly iconService: IconService,
    ) {}
    
    get() {
        return this.iconService.get();
    }
}
```

## License

MIT

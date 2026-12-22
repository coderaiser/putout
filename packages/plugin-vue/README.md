# @putout/plugin-vue [![NPM version][NPMIMGURL]][NPMURL]

[NPMIMGURL]: https://img.shields.io/npm/v/@putout/plugin-vue.svg?style=flat&longCache=true
[NPMURL]: https://npmjs.org/package/@putout/plugin-vue "npm"

🐊[**Putout**](https://github.com/coderaiser/putout) plugin adds ability to improve `*.vue` files. Works with [`@putout/processor-vue`](https://github.com/coderaiser/putout/tree/master/packages/processor-vue). *Not bundled*.

## Install

```
npm i @putout/plugin-vue -D
```

## Rules

- ✅ [convert-v-deep-to-deep](#convert-v-deep-to-deep);

## Config

```json
{
    "processors": ["vue"],
    "plugins": ["vue"]
}
```

## convert-v-deep-to-deep

> The `::v-deep` combinator is deprecated in Vue 3, use `:deep()` instead.
>
> (c) [RFC 0023: Scoped Styles Changes](https://github.com/vuejs/rfcs/blob/master/active-rfcs/0023-scoped-styles-changes.md).

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/bff00f45dd9470d521191d5d93bf07ea/5a39316996e9fe2061ccd23aa145c80dbaa58417).

### ❌ Example of incorrect code

```css
.a ::v-deep .b {
    margin: 0;
}

::v-deep(.c) {
    margin: 0;
}
```

### ✅ Example of correct code

```css
.a :deep(.b) {
    margin: 0;
}

:deep(.c) {
    margin: 0;
}
```

## License

MIT


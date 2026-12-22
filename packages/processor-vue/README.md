# @putout/processor-vue [![NPM version][NPMIMGURL]][NPMURL]

[NPMIMGURL]: https://img.shields.io/npm/v/@putout/processor-vue.svg?style=flat&longCache=true
[NPMURL]: https://npmjs.org/package/@putout/processor-vue "npm"

🐊[**Putout**](https://github.com/coderaiser/putout) processor adds ability to lint `js`, `ts` and `css` code of `*.vue` files.

- ✅ `<script>` and `<script setup>` are linted as `js`, `jsx`, `ts` or `tsx`, according to `lang`;
- ✅ `<style>` is linted with [`@putout/processor-css`](https://github.com/coderaiser/putout/tree/master/packages/processor-css), `lang="scss"`, `less` and others are skipped;
- ✅ `<style>` is passed to plugins as `js`, like in `@putout/processor-css`, only changed blocks are reprinted;
- ✅ blocks with `src` and empty blocks are skipped;
- ✅ `<template>` is never changed;
- ✅ `v-bind()`, `:deep()`, `:slotted()`, `:global()` in `<style>` are not reported;
- ✅ compiler errors are reported as `parser (vue)`, such file is not fixed.

## Install

```
npm i @putout/processor-vue -D
```

## Usage

Add to `.putout.json`:

```json
{
    "processors": ["vue"]
}
```

Rule `variables/remove-unused` is turned off for `*.vue` by default: `putout` does not see the `<template>`, so variables used only there look unused.

## License

MIT

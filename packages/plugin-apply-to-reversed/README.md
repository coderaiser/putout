# @putout/plugin-apply-to-reversed [![NPM version][NPMIMGURL]][NPMURL]

[NPMIMGURL]: https://img.shields.io/npm/v/@putout/plugin-apply-to-reversed.svg?style=flat&longCache=true
[NPMURL]: https://npmjs.org/package/@putout/plugin-apply-to-reversed "npm"

> The `toReversed()` method of `Array` instances is the copying version of the `reverse()` method. It returns a new array with the elements in reversed order.
> (c) [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toReversed)

🐊[**Putout**](https://github.com/coderaiser/putout) plugin adds ability to apply `toReversed`.

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/e245aa5052a68eb2523febcbca60e190/eaf9dda91721b273942d05e23861ff8c052bad78).

## Install

```
npm i @putout/plugin-apply-to-reversed
```

## Rule

```json
{
    "rules": {
        "apply-to-reversed": "on"
    }
}
```

## ❌ Example of incorrect code

```js
[...a].reverse();
```

## ✅ Example of correct code

```js
a.toReversed();
```

## License

MIT

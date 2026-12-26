# @putout/plugin-types [![NPM version][NPMIMGURL]][NPMURL]

[NPMIMGURL]: https://img.shields.io/npm/v/@putout/plugin-types.svg?style=flat&longCache=true
[NPMURL]: https://npmjs.org/package/@putout/plugin-types "npm"

🐊[**Putout**](https://github.com/coderaiser/putout) plugin adds ability to help with transforming code related to types.

## Install

```
npm i putout @putout/plugin-types -D
```

## Rules

- ✅ [apply-boolean](#apply-boolean);
- ✅ [apply-is-array](#apply-is-array);
- ✅ [apply-is-nan](#apply-is-nan);
- ✅ [apply-number](#apply-number);
- ✅ [convert-typeof-to-is-type](#convert-typeof-to-is-type);
- ✅ [declare](#declare);
- ✅ [remove-double-negations](#remove-double-negations);
- ✅ [remove-useless-constructor](#remove-useless-constructor);
- ✅ [remove-useless-conversion](#remove-useless-conversion);
- ✅ [remove-useless-is-undefined](#remove-useless-is-undefined);
- ✅ [remove-useless-typeof](#remove-useless-typeof);

## Config

```json
{
    "rules": {
        "types/apply-boolean": "on",
        "types/apply-is-array": "on",
        "types/apply-is-nan": "on",
        "types/apply-number": "on",
        "types/convert-typeof-to-istype": "on",
        "types/declare": "on",
        "types/remove-double-negations": "on",
        "types/remove-useless-constructor": "on",
        "types/remove-useless-conversion": "on",
        
        "types/remove-useless-is-undefined": "on",
        "types/remove-useless-typeof": "on"
    }
}
```

## apply-boolean

> The `Boolean()` constructor creates `Boolean` objects. When called as a function, it returns primitive values of type `Boolean`.
>
> (c) [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/150f85ffc72f6f84249e75f38e21c081/d1588cd27f8854232cb08a4656bf238412501ef9).

### ❌ Example of incorrect code

```js
!!(a || b);
```

### ✅ Example of correct code

```js
Boolean(a || b);
```

## apply-is-array

> The `Array.isArray()` method determines whether the passed value is an `Array`.
> When checking for `Array` instance, `Array.isArray()` is preferred over `instanceof` because it works through `iframes`.
>
> (c) [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)

### ❌ Example of incorrect code

```js
x instanceof Array;
```

### ✅ Example of correct code

```js
const {isArray} = Array;
isArray(x);
```

In case of using `inline` option:

```json
{
    "rules": {
        "types/apply-is-array": ["on", {
            "inline": true
        }]
    }
}
```

`Array.isArray` will be inlined:

```js
Array.isArray(x);
```

## apply-is-nan

> The `NaN` global property is a value representing Not-A-Number: `NaN !== NaN`.
>
> (c) [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NaN)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/e8ff80a3f522626c2d049b771692ced1/7ea6eb75d7d39f20654753fc2d800f7d881abaca)

### ❌ Example of incorrect code

```js
if (a === NaN)
    console.log();
```

### ✅ Example of correct code

```js
if (Number.isNaN(a))
    console.log();
```

## apply-number

> The `Number` constructor contains constants and methods for working with numbers. Values of other types can be converted to numbers using the `Number()` function
>
> (c) [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/05ad2a403eb6d765a190297c492fd6d1/3cf396d108bbb4822317b6d6856db3a4c26fa3c1).

### ❌ Example of incorrect code

```js
const onError = (error) => {
    return error ? 1 : 0;
};
```

### ✅ Example of correct code

```js
const onError = (error) => {
    return Number(Boolean(error));
};
```

## convert-typeof-to-is-type

> The `typeof` operator returns a string indicating the type of the unevaluated operand.
>
> (c) [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)

### ❌ Example of incorrect code

```js
if (typeof a === 'boolean')
    return x;
```

### ✅ Example of correct code

```js
const isBool = (a) => typeof a === 'boolean';

if (isBool(a))
    return x;
```

## declare

Based on [`@putout/operator-declare`](https://github.com/coderaiser/putout/tree/master/packages/operator-declare#putoutoperator-declare-).
Supported assertions:

- `isString`;
- `isSet`;
- `isEmptyString`;
- `isNumber`;
- `isNumberLike` - checks if `a` can be convert to `Number` from `String`;
- `isFn`;
- `isBool`;
- `isObject`;
- `isUndefined`;
- `isSymbol`;
- `isNull`;
- `isBigInt`;
- `isArray`;
- `isEmptyArray`;
- `isError`;
- `isRegExp`;

### ❌ Example of incorrect code

```js
isString('hello');
isNumber('a' - 5);
```

### ✅ Example of correct code

```js
const isString = (a) => typeof a === 'string';
const isNumber = (a) => !Number.isNaN(a) && typeof a === 'number';

isString('hello');

isNumber('a' - 5);
```

When you want to skip some declaration use `dismiss`:

```json
{
    "rules": {
        "types/declare": ["on", {
            "dismiss": ["isString"]
        }]
    }
}
```

## remove-double-negations

> It is possible to use a couple of **NOT** operators (`!!`) in series to explicitly force the conversion of any value to the corresponding boolean primitive. The conversion is based on the "truthyness" or "falsyness" of the value.
>
> The same conversion can be done through the `Boolean` function.
>
> (c) [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT)

### ❌ Example of incorrect code

```js
if (!!a)
    console.log('hi');
```

### ✅ Example of correct code

```js
if (a)
    console.log('hi');
```

## remove-useless-constructor

> Wrapper classes have surprising behaviour, such as `new Boolean(false)` evaluating to `true`.
>
> (c) [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html#primitive-types-wrapper-classes)

🐊[**Putout**](https://github.com/coderaiser/putout) plugin adds ability to remove useless `constructor`. Use with [`new/remove-useless`](https://github.com/coderaiser/putout/tree/master/packages/plugin-new#readme).

### ❌ Example of incorrect code

```js
const s = String('hello');
const b = Boolean(false);
const n = Number(5);
```

### ✅ Example of correct code

```js
const s = 'hello';
const b = false;
const n = 5;
```

## remove-useless-conversion

### ❌ Example of incorrect code

```js
const a = !![1].includes(1);
const b = Boolean([1].includes(1));
```

### ✅ Example of correct code

```js
const a = [1].includes(1);
```

## remove-useless-is-undefined

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/53d5b7e858bb3bdd0c936fe2232e878f/6041bf8650e32d480c2609d998a8f904ae57bb1d).

### ❌ Example of incorrect code

```js
this.session.enter(this.mode(), {
    email,
    password,
    ...!isUndefined(consent) && {
        consent,
        name: this.name,
    },
});
```

### ✅ Example of correct code

```js
this.session.enter(this.mode(), {
    email,
    password,
    ...consent && {
        consent,
        name: this.name,
    },
});
```

## Comparison

| Linter        | Rule | Fix |
|---------------|------|-----|
| 🐊 **Putout** | [`types`](https://github.com/coderaiser/putout/tree/master/packages/plugin-types#readme) | ✅   |
| ⏣ **ESLint**  | [`no-implicit-coercion`](https://eslint.org/docs/rules/no-implicit-coercion) | ✅   |

## remove-useless-typeof

> The `typeof` operator returns a string indicating the type of the unevaluated operand.
>
> (c) [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)

### ❌ Example of incorrect code

```js
typeof typeof 'hello';
```

### ✅ Example of correct code

```js
typeof 'hello';
```

## License

MIT

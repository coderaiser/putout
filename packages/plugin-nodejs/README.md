# @putout/plugin-nodejs [![NPM version][NPMIMGURL]][NPMURL]

[NPMIMGURL]: https://img.shields.io/npm/v/@putout/plugin-nodejs.svg?style=flat&longCache=true
[NPMURL]: https://npmjs.org/package/@putout/plugin-nodejs "npm"

> **Node.js** is an open-source, cross-platform, **JavaScript** runtime environment.
>
> (c) [Nodejs.org](https://nodejs.org/en/)

🐊[**Putout**](https://github.com/coderaiser/putout) plugin adds ability to transform to new **Node.js** API and apply best practices.

## Install

```
npm i putout @putout/plugin-nodejs -D
```

## Rules

- ✅ [add-missing-strict-mode](#add-missing-strict-mode);
- ✅ [add-node-prefix](#add-node-prefix);
- ✅ [apply-await-to-set-timeout](#apply-await-to-set-timeout);
- ✅ [apply-import-meta](#apply-import-meta);
- ✅ [apply-inherit](#apply-inherit);
- ✅ [apply-style-text](#apply-style-text);
- ✅ [convert-buffer-to-buffer-alloc](#convert-buffer-to-buffer-alloc);
- ✅ [convert-commonjs-to-esm](#convert-commonjs-to-esm);
- ✅ [convert-default-export-to-default](#convert-default-export-to-default);
- ✅ [convert-esm-to-commonjs](#convert-esm-to-commonjs);
- ✅ [convert-exports-to-module-exports](#convert-exports-to-module-exports);
- ✅ [convert-fs-promises](#convert-fs-promises);
- ✅ [convert-promisify-to-fs-promises](#convert-promisify-to-fs-promises);
- ✅ [convert-top-level-return](#convert-top-level-return);
- ✅ [convert-url-parse-to-new-url](#convert-url-parse-to-new-url);
- ✅ [convert-url-to-dirname](#convert-url-to-dirname);
- ✅ [declare](#declare);
- ✅ [declare-after-require](#declare-after-require);
- ✅ [declare-timers](#declare-timers);
- ✅ [group-require-by-id](#group-require-by-id);
- ✅ [remove-illegal-strict-mode](#remove-illegal-strict-mode);
- ✅ [remove-process-exit](#remove-process-exit);
- ✅ [remove-top-level-process-exit](#remove-top-level-process-exit);
- ✅ [remove-useless-exports-assign](#remove-useless-exports-assign);
- ✅ [remove-useless-promisify](#remove-useless-promisify);
- ✅ [remove-useless-strict-mode](#remove-useless-strict-mode);

## File rules

- ✅ [apply-privately-required-file](#apply-privately-required-file);
- ✅ [cjs-file](#cjs-file);
- ✅ [mjs-file](#mjs-file);
- ✅ [rename-file-cjs-to-js](#rename-file-cjs-to-js);
- ✅ [rename-file-mjs-to-js](#rename-file-mjs-to-js);

## Config

```json
{
    "rules": {
        "nodejs/add-missing-strict-mode": "on",
        "nodejs/add-node-prefix": "on",
        
        "nodejs/apply-await-to-set-timeout": "on",
        "nodejs/apply-import-meta": "off",
        "nodejs/apply-inherit": "on",
        
        "nodejs/apply-privately-required-file": "off",
        "nodejs/apply-style-text": "on",
        
        "nodejs/cjs-file": "off",
        
        "nodejs/convert-buffer-to-buffer-alloc": "on",
        "nodejs/convert-commonjs-to-esm": "off",
        
        "nodejs/convert-default-export-to-default": "on",
        "nodejs/convert-esm-to-commonjs": "off",
        
        "nodejs/convert-exportst-to-module-exports": "on",
        "nodejs/convert-fs-promises": "on",
        "nodejs/convert-promisify-to-fs-promises": "on",
        
        "nodejs/convert-top-level-return": "on",
        "nodejs/convert-url-parse-to-new-url": "on",
        "nodejs/convert-url-to-dirname": "off",
        
        "nodejs/declare": "on",
        "nodejs/declare-after-require": "on",
        "nodejs/declare-timers": "on",
        "nodejs/group-require-by-id": "on",
        "nodejs/mjs-file": "off",
        
        "nodejs/remove-illegal-strict-mode": "on",
        "nodejs/remove-process-exit": "on",
        
        "nodejs/remove-top-level-process-exit": "on",
        
        "nodejs/remove-useless-exports-assign": "on",
        "nodejs/remove-useless-promisify": "on",
        "nodejs/remove-useless-strict-mode": "on",
        "nodejs/rename-file-cjs-to-js": "off",
        "nodejs/rename-file-mjs-to-js": "off"
    }
}
```

## add-missing-strict-mode

> **Strict mode** makes several changes to normal **JavaScript** semantics:
>
> - Eliminates some **JavaScript** silent errors by changing them to throw errors.
> - Fixes mistakes that make it difficult for **JavaScript** engines to perform optimizations: strict mode code can sometimes be made to run faster than identical code that's not strict mode.
> - Prohibits some syntax likely to be defined in future versions of **ECMAScript**.
>
> (c) [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode)

Add **strict mode** to **CommonJS**:

### ❌ Example of incorrect code

```js
const a = require('b');
```

### ✅ Example of correct code

```js
'strict mode';

const a = require('b');
```

## add-node-prefix

> `Deno` supports using Node.js built-in modules such as `fs`, `path`, `process`, and many more via `node`: specifiers.
>
> (c) [deno.land](https://deno.land/manual@v1.36.3/node/node_specifiers)

Check out in 🐊[Putout Editor](https://putout.cloudcmd.io/#/gist/534093e0bf0a4407796c08d62bcbcb92/766a1d608f155920b21aa1f53a8e33280a664309).

### ❌ Example of incorrect code

```js
import fs from 'fs';

const path = require('path');
await import('path');
```

### ✅ Example of correct code

```js
import fs from 'node:fs';

const path = require('node:path');
await import('node:path');
```

### Comparison

| Linter        | Rule | Fix |
|---------------|------|-----|
| 🐊 **Putout** | [`add-node-prefix`](https://github.com/coderaiser/putout/tree/master/packages/plugin-nodejs/add-node-prefix#readme) | ✅   |
| ⏣ **ESLint**  | [`prefer-node-protocol`](https://github.com/eslint-community/eslint-plugin-n/blob/master/docs/rules/prefer-node-protocol.md#readme) | ✅   |

## apply-await-to-set-timeout

> The `timers/promises` API provides an alternative set of timer functions that return `Promise` objects.
>
> (c) [nodejs.org](https://nodejs.org/api/timers.html#timers-promises-api)

Check out in 🐊[Putout Editor](https://putout.cloudcmd.io/#/gist/3bac49ffe23c58ced9cae1c2febe2c0a/b382cb0129445915352495bae5c17f463480420c).

Applied to **ESM** only, and skipped when global `setTimeout` is also used with a callback. The import is added by [declare-timers](#declare-timers).

### ❌ Example of incorrect code

```js
import a from 'a';

await new Promise((resolve) => setTimeout(resolve, 100));
```

### ✅ Example of correct code

```js
import {setTimeout} from 'node:timers/promises';
import a from 'a';

await setTimeout(100);
```

## apply-import-meta

### ❌ Example of incorrect code

```js
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
```

### ✅ Example of correct code

```js
const __filename = import.meta.filename;
const __dirname = import.meta.dirname;
```

## apply-inherit

> `'inherit'` equivalent to `['inherit', 'inherit', 'inherit']` or `[0, 1, 2]`
>
> (c) [nodejs.org](https://nodejs.org/api/child_process.html)

Check out in 🐊[Putout Editor](https://putout.cloudcmd.io/#/gist/4484be0da138f98ee421c088d57b79ef/7da6991556659592e6d85c5fc8a85be1ca952df9).

### ❌ Example of incorrect code

```js
spawn('ls', [], {
    stdio: [0, 1, 2],
});
```

### ✅ Example of correct code

```js
spawn('ls', [], {
    stdio: 'inherit',
});
```

## apply-privately-required-file

> Entries in the imports field must be strings starting with `#`.
> Package imports permit mapping to external packages.
> This field defines subpath imports for the current package.
>
> (c) [nodejs.org](https://nodejs.org/api/packages.html#imports)

Let's consider file structure:

```
/
|-- package.json {"imports": {"#is": {"default": "./lib/tokenize/is.js"}}}
|-- lib/
|  `-- tokenize/
|     `-- is.js "export const isPrev = () => {}"
|     `-- expressions/
        `-- spread-element.js "const {isPrev} = require('../is.js')"
```

In this case `spread-element.js` can be fixed:

### ❌ Example of incorrect code

```js
const {isPrev} = require('../is.js');
```

### ✅ Example of correct code

```js
const {isPrev} = require('#is');
```

## apply-style-text

Fixes `TypeError`:

> `TypeError [ERR_INVALID_ARG_VALUE]: The argument 'format' must be one of: 'reset', 'bold', 'dim', 'italic', 'underline', 'blink', 'inverse', 'hidden', 'strikethrough', 'doubleunderline', 'black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white', 'bgBlack', 'bgRed', 'bgGreen', 'bgYellow', 'bgBlue', 'bgMagenta', 'bgCyan', 'bgWhite', 'framed', 'overlined', 'gray', 'redBright', 'greenBright', 'yellowBright', 'blueBright', 'magentaBright', 'cyanBright', 'whiteBright', 'bgGray', 'bgRedBright', 'bgGreenBright', 'bgYellowBright', 'bgBlueBright', 'bgMagentaBright', 'bgCyanBright', 'bgWhiteBright'. Received 'grey'`

Check out in 🐊[Putout Editor](https://putout.cloudcmd.io/#/gist/7d2ce9da4a4799398e3c110182ab7e7f/10a5878228fcb7486b0faa46713cfb902165d15c).

### ❌ Example of incorrect code

```js
styleText('grey', `${line}:${column}`);
```

### ✅ Example of correct code

```js
styleText('gray', `${line}:${column}`);
```

## cjs-file

Run [convert-esm-to-commonjs](#convert-esm-to-commonjs) for all `*.cjs` files with help of [redlint](https://github.com/putoutjs/redlint).

Check out in 🐊[Putout Editor](https://putout.cloudcmd.io/#/gist/779e7fb720af59afc2d3da082088fd4c/d0b85b07c6aaf2b902a1c7eb7ae121dbcd181033).

## convert-buffer-to-buffer-alloc

> The `Buffer()` function and `new Buffer()` constructor are **deprecated** due to API usability issues that can lead to accidental security issues.
>
> (c) [DEP0005](https://nodejs.org/api/deprecations.html#deprecations_dep0005_buffer_constructor)

Check out in 🐊[Putout Editor](https://putout.cloudcmd.io/#/gist/5379bcdfa3d76f7b7121c9671ae48375/2fc2c7f96fc8284788c00914a9b29bfeea8b13d4).

### ❌ Example of incorrect code

```js
const n = 100;
const buf = [];

new Buffer(123);
new Buffer(n);
new Buffer('hello');

new Buffer([]);
new Buffer(buf);
```

### ✅ Example of correct code

```js
const n = 100;
const buf = [];

Buffer.alloc(123);
Buffer.alloc(n);
Buffer.from('hello');

Buffer.from([]);
Buffer.from(buf);
```

## convert-default-export-to-default

> `MockModuleOptions.defaultExport` and `MockModuleOptions.namedExports` have been consolidated into a single option `lMockModuleOptions.exports` to align with user expectations and other test runners.
>
> (c) [Node.js v25.9.0](https://nodejs.org/en/blog/release/v25.9.0):

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/998124eb43b7726033d74ea5935a47e4/eeed3689e491501c54d37fe1b8d57fd6597e3ebc).

### ❌ Example of incorrect code

```js
mock.module('fs', {
    defaultExport: hello,
    namedExports: {
        foo,
        hello,
        abc,
    },
});
```

### ✅ Example of correct code

```js
mock.module('fs', {
    default: hello,
    foo,
    hello,
    abc,
});
```

## convert-esm-to-commonjs

> **CommonJS** is a module system supported in Node, it provides a `require` function, which can be used to access the `exports` object exposed by another file.
>
> (c) [parceljs](https://parceljs.org/languages/javascript/)

Convert **EcmaScript Modules** to **CommonJS**.

### ❌ Example of incorrect code

```js
import hello from 'world';
```

### ✅ Example of correct code

```js
const hello = require('world');
```

## convert-exports-to-module-exports

Since `exports = 5` wan't make any export, just change value of variable.
Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/8b2af2c4ad005ed1c77cde41377caaad/dfdccc794037d7f67bde1e7d7244bf5f14abebce).

### ❌ Example of incorrect code

```js
exports.x = 5;
```

### ✅ Example of correct code

```js
module.exports.x = 5;
```

## convert-fs-promises

Convert [fs.promises](https://nodejs.org/dist/latest-v15.x/docs/api/fs.html#fs_fs_promises_api) into form that will be simpler to use and convert to and from **ESM**.

### ❌ Example of incorrect code

```js
const {readFile} = require('fs').promises;
```

### ✅ Example of correct code

```js
const {readFile} = require('fs/promises');
```

## convert-promisify-to-fs-promises

### ❌ Example of incorrect code

```js
const fs = require('fs');
const readFile = promisify(fs.readFile);
```

### ✅ Example of correct code

```js
const {readFile} = require('fs/promises');
```

## convert-top-level-return

### ❌ Example of incorrect code

```js
return;
```

### ✅ Example of correct code

```js
process.exit();
```

## convert-url-parse-to-new-url

> The legacy URL API is deprecated.  Please use the [WHATWG URL API](https://nodejs.org/docs/latest/api/url.html#the-whatwg-url-api) instead.
>
> (c) [nodejs.org](https://nodejs.org/docs/latest/api/deprecations.html#dep0116-legacy-url-api)

Checkout in [**Putout Editor**](https://putout.cloudcmd.io/#/gist/add9bf9ea5e438e44701996fa19ce74f/73e7b94e7243b18c060e1a36781609bb79f90377).

### ❌ Example of incorrect code

```js
const parsed = url.parse(req.url);
```

### ✅ Example of correct code

```js
const parsed = new URL(req.url);
```

## convert-url-to-dirname

Only for **CommonJS**.

Disabled by default. 🐊**Putout** enables it for `*.cjs` files, and for `*.{js,ts}` files when `type` in `package.json` is `commonjs` or not set.

### ❌ Example of incorrect code

```js
const {readFile} = require('fs/promises');
const file = new URL('../../package.json', import.meta.url);
```

### ✅ Example of correct code

```js
const {readFile} = require('fs/promises');
const {join} = require('path');
const file = join(__dirname, '../../package.json');
```

## convert-commonjs-to-esm/require

Convert **CommonJS** **EcmaScript Modules**.

> **EcmaScript module** syntax is the standard way to import and export values between files in **JavaScript**. The `import` statement can be used to reference a value exposed by the `export` statement in another file.
>
> (c) [parceljs](https://parceljs.org/languages/javascript/)

### ❌ Example of incorrect code

```js
const {join} = require('path');

const args = require('minimist')({
    string: ['a', 'b'],
});
```

### ✅ Example of correct code

```js
import {join} from 'path';
import minimist from 'minimist';

const args = minimist({
    string: ['a', 'b'],
});
```

## convert-commonjs-to-esm/exports

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/39dd730c35e488db3e2cf8d4b4df0c5a/feb042a49539e6b4b2165558a1c636b705726c47).

### ❌ Example of incorrect code

```js
module.exports = () => {};
```

### ✅ Example of correct code

```js
export default () => {};
```

## convert-commonjs-to-esm/declare-filename

Declare `__filename` in `ESM`, disabled by default.

### ❌ Example of incorrect code

```js
import a from 'a';

console.log(__filename);
```

### ✅ Example of correct code

```js
import a from 'a';

const __filename = import.meta.filename;

console.log(__filename);
```

## convert-commonjs-to-esm/declare-dirname

Declare `__dirname` in `ESM`, disabled by default.

### ❌ Example of incorrect code

```js
import a from 'a';

console.log(__dirname);
```

### ✅ Example of correct code

```js
import a from 'a';

const __dirname = import.meta.dirname;

console.log(__dirname);
```

## convert-commonjs-to-esm/declare-require

Declare `require` in `ESM` for calls with a dynamic argument, disabled by default.

### ❌ Example of incorrect code

```js
import a from 'a';

require(name);
```

### ✅ Example of correct code

```js
import a from 'a';

const require = createRequire(import.meta.url);

require(name);
```

## declare

Add declarations to built-in node.js modules:

- [buffer](https://nodejs.org/dist/latest-v24.x/docs/api/buffer.html);
- [child_process](https://nodejs.org/dist/latest-v24.x/docs/api/child_process.html);
- [events](https://nodejs.org/dist/latest-v24.x/docs/api/events.html);
- [fs](https://nodejs.org/dist/latest-v24.x/docs/api/fs.html);
- [path](https://nodejs.org/dist/latest-v24.x/docs/api/path.html);
- [process](https://nodejs.org/dist/latest-v24.x/docs/api/process.html);
- [module](https://nodejs.org/dist/latest-v24.x/docs/api/module.html);
- [stream](https://nodejs.org/dist/latest-v24.x/docs/api/stream.html);
- [os](https://nodejs.org/dist/latest-v24.x/docs/api/os.html);
- [url](https://nodejs.org/dist/latest-v24.x/docs/api/url.html);
- [util](https://nodejs.org/dist/latest-v24.x/docs/api/util.html);
- [zlib](https://nodejs.org/dist/latest-v24.x/docs/api/zlib.html);
- [timers](https://nodejs.org/dist/latest-v24.x/docs/api/timers.html), `scheduler` only: `setTimeout`, `setInterval` and `setImmediate` are declared by [`declare-timers`](#declare-timers);

Based on [`@putout/operator-declare`](https://github.com/coderaiser/putout/tree/master/packages/operator-declare#putoutoperator-declare-).

### ❌ Example of incorrect code

```js
await readFile('hello.txt', 'utf8');
```

### ✅ Example of correct code

```js
import {readFile} from 'fs/promises';

await readFile('hello.txt', 'utf8');
```

When you want to skip some declaration use `dismiss`:

```json
{
    "rules": {
        "nodejs/declare": ["on", {
            "dismiss": ["readFile"]
        }]
    }
}
```

## declare-after-require

> **Node.js** follows the **CommonJS** module system, and the builtin `require` function is the easiest way to include modules that exist in separate files. The basic functionality of `require` is that it reads a JavaScript file, executes the file, and then proceeds to return the `exports` object.
>
> (c) [Nodejs.org](https://nodejs.org/en/knowledge/getting-started/what-is-require/)

Check out in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/https://putout.cloudcmd.io/#/gist/ddf5731ae829beec4d3018d4d9ac2150/342738b63337bfa9b4fc08c5b301483ea2b5ba9c).For **ESM** use [`esm/declare-imports-first`](https://github.com/coderaiser/putout/tree/master/packages/plugin-esm#declare-imports-first).

### ❌ Example of incorrect code

```js
const name = 'hello.txt';
const {readFile} = require('fs/promises');
```

### ✅ Example of correct code

```js
const {readFile} = require('fs/promises');
const name = 'hello.txt';
```

## declare-timers

Declare `setTimeout`, `setInterval` and `setImmediate`. **Node.js** has two functions with each name: the callback one in [`node:timers`](https://nodejs.org/dist/latest-v24.x/docs/api/timers.html), the same as the global, and the one that returns a `Promise` in [`node:timers/promises`](https://nodejs.org/dist/latest-v24.x/docs/api/timers.html#timers-promises-api). Which one is declared depends on the call:

- an awaited call (`await setTimeout(1000)`, `for await (const a of setInterval(1000))`) gets `node:timers/promises`;
- a call with a function as first argument (`setTimeout(fn, 1000)`) gets `node:timers`;
- anything else, or a file that uses both kinds, is left alone.

`nodejs/declare` does not declare these names, so `dismiss` of `nodejs/declare` does not apply to them: turn off `nodejs/declare-timers` instead.

Checkout in 🐊[Putout Editor](https://putout.cloudcmd.io/#/gist/160d48ff4b9fbbeb9808d47bbb6c8413/73bd8b7355b55e268b09c6bc698c48faa8ff097d).

### ❌ Example of incorrect code

```js
await setTimeout(1000);
```

```js
setTimeout(() => done(), 1000);
```

### ✅ Example of correct code

```js
import {setTimeout} from 'node:timers/promises';

await setTimeout(1000);
```

```js
import {setTimeout} from 'node:timers';

setTimeout(() => done(), 1000);
```

## group-require-by-id

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/ff39c5d912d836a25b96772d8045dacb/fa8d8e1ebf8ac5f19a536247536f4bccf4fdac3d). For **ESM** use [`esm/group-imports-by-sources`](https://github.com/coderaiser/putout/tree/master/packages/plugin-esm#group-imports-by-source).

### ❌ Example of incorrect code

```js
const ss = require('../../bb/ss');
const d = require('../hello');
const react = require('react');
const {lodash} = require('lodash');
const fs = require('node:fs');
const b = require('./ss');
const m = require(x);
const c = 5;
```

### ✅ Example of correct code

```js
const fs = require('node:fs');
const react = require('react');
const {lodash} = require('lodash');
const ss = require('../../bb/ss');
const d = require('../hello');

const b = require('./ss');
const m = require(x);
const c = 5;
```

## mjs-file

Run [convert-commonjs-to-esm](#convert-commonjs-to-esm) for all `*.cjs` files with help of [redlint](https://github.com/putoutjs/redlint).

Check out in 🐊[Putout Editor](https://putout.cloudcmd.io/#/gist/779e7fb720af59afc2d3da082088fd4c/d0b85b07c6aaf2b902a1c7eb7ae121dbcd181033).

## remove-illegal-strict-mode

> `SyntaxError: "use strict" not allowed in function with non-simple parameters`
> The JavaScript exception `"use strict" not allowed in function` occurs when a `use strict` directive is used at the top of a function with default parameters, rest parameters, or destructuring parameters.
>
> (c) [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Strict_non_simple_params)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/a2ff9020bd33d11f3927d4d68c830c50/e6732329a0cca03c09ec0d36b43bfaec17966eff).

### ❌ Example of incorrect code

```ts
function x1(...a) {
    'use strict';
}

function x2(a, b = 3) {
    'use strict';
}

function x3({a}) {
    'use strict';
}

function x4([a]) {
    'use strict';
}

function x5(...a) {
    'use strict';
}
```

### ✅ Example of correct code

```js
function x1(...a) {}

function x2(a, b = 3) {}

function x3({a}) {}

function x4([a]) {}

function x5(...a) {}
```

## remove-process-exit

In most cases `process.exit()` is called from `bin` directory, if not - disable this rule using `match`.

```diff
-process.exit();
```

## remove-top-level-process-exit

Top-level `process.exit()` has no sense (except debugging).

Checkout in ✅[**Putout Editor**](https://putout.cloudcmd.io/#/gist/3aa8331269e49266d60914984027f9ed/9909ac2c07534299f64fee5ebf95cfc37ef04f11).

```diff
-process.exit();
```

## remove-useless-exports-assign

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/c4dbbdae2d02a11421320d99873ffb48/7d22a36f109125d9750794d881651a24e5d8e4bb).

### ❌ Example of incorrect code

```js
exports = require('./abc.js');
module.exports = exports;
```

### ✅ Example of correct code

```js
module.exports = require('./abc.js');
```

## remove-useless-promisify

> Takes a function following the common error-first callback style, i.e. taking an (err, value) => ... callback as the last argument, and returns a version that returns promises.
>
> (c) [nodejs.org](https://nodejs.org/dist/latest-v21.x/docs/api/util.html#utilpromisifyoriginal)

Remove useless [`promisify()`](https://nodejs.org/dist/latest-v21.x/docs/api/util.html#utilpromisifyoriginal). Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/31000391865a36dfec2f8db5c2e98601/ce8867f83a84ecbe073637b9ceae58a443817187).

### ❌ Example of incorrect code

```js
export const readSize = promisify(async (dir, options, callback) => {});
```

### ✅ Example of correct code

```js
export const readSize = async (dir, options, callback) => {};
```

## remove-useless-strict-mode

> The entire contents of JavaScript modules are automatically in strict mode, with no statement needed to initiate it.
>
> (c) [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode)

### ❌ Example of incorrect code

```js
'strict mode';

import a from 'b';
```

### ✅ Example of correct code

```js
import a from 'b';
```

## rename-file-cjs-to-js

Rename `*.cjs` files when `type === "commonjs"`:

```diff
 /
 |-- package.json
 `-- lib/
-     `-- hello.cjs
+     `-- hello.js
```

Check out in 🐊[Putout Editor](https://putout.cloudcmd.io/#/gist/8d8f3cd6662b70abbd5e4a2e4835077f/e43319fd63291ec3a5028b30a83f3c91fe90325e).

## rename-file-mjs-to-js

Rename `*.mjs` files when `type === "module"`:

```diff
 /
 |-- package.json
 `-- lib/
-     `-- hello.mjs
+     `-- hello.js
```

Check out in 🐊[Putout Editor](https://putout.cloudcmd.io/#/gist/94fb3298b210e703b01db9a6826942bc/dfe2462451c6b3d4d47da7fd8d39dc8e53bb16eb).

## License

MIT

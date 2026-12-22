# @putout/type-checker [![NPM version][NPMIMGURL]][NPMURL]

[NPMIMGURL]: https://img.shields.io/npm/v/@putout/type-checker.svg?style=flat&longCache=true
[NPMURL]: https://npmjs.org/package/@putout/type-checker "npm"

DSL to check AST-nodes, with coverage of checkers. Used by 🐊[**Putout**](https://github.com/coderaiser/putout) and [`@putout/printer`](https://github.com/putoutjs/printer).

## Install

```
npm i @putout/type-checker
```

## API

When you need to match `ExpressionStatement`, but not `BlockStatement`:

```js
import {createTypeChecker} from '@putout/type-checker';

const check = createTypeChecker([
    ['-', 'BlockStatement'],
    ['+', 'ExpressionStatement'],
]);

check({
    type: 'ExpressionStatement',
});
// returns
true;
```

When you write plugins for 🐊**Putout**, use [`@putout/operator-type-checker`](https://github.com/coderaiser/putout/tree/master/packages/operator-type-checker#readme).

## Coverage

The strong side of Type Checker is coverage reports:

> 🌴 Checkers Covered

To check coverage set `TYPE_CHECK=1` when running tests, and call `whenTestsEnds` at the end:

```js
import {callWhenTestsEnds} from 'supertape';
import {whenTestsEnds} from '@putout/type-checker/when-tests-ends';

callWhenTestsEnds('TYPE_CHECK', whenTestsEnds);
```

## License

MIT

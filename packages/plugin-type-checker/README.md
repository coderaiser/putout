# @putout/plugin-type-checker [![NPM version][NPMIMGURL]][NPMURL]

[NPMIMGURL]: https://img.shields.io/npm/v/@putout/plugin-type-checker.svg?style=flat&longCache=true
[NPMURL]: https://npmjs.org/package/@putout/plugin-type-checker "npm"

🐊[**Putout**](https://github.com/coderaiser/putout) adds support of transformations for type checkers created with `createTypeChecker` of [`putout`](https://github.com/coderaiser/putout/tree/master/packages/operator-type-checker#readme).

## Install

```
npm i @putout/plugin-type-checker -D
```

## Rules

- ✅ [add-missing-arrow](#add-missing-arrow);
- ✅ [add-missing-colon](#add-missing-colon);
- ✅ [add-missing-spaces](#add-missing-spaces);
- ✅ [add-missing-tuples](#add-missing-tuples);
- ✅ [apply](#apply);
- ✅ [apply-boolean-operator](#apply-boolean-operator);
- ✅ [check-if-success-possible](#check-if-success-possible);
- ✅ [check-type-passed](#check-type-passed);
- ✅ [convert-arrow-to-checker](#convert-arrow-to-checker);
- ✅ [merge-tuples](#merge-tuples);
- ✅ [remove-trailing-spaces](#remove-trailing-spaces);
- ✅ [remove-useless-arrow](#remove-useless-arrow);
- ✅ [remove-useless-colon](#remove-useless-colon);
- ✅ [remove-useless-not](#remove-useless-not);
- ✅ [remove-useless-path](#remove-useless-path);
- ✅ [remove-useless-spaces](#remove-useless-spaces);
- ✅ [remove-useless-success](#remove-useless-success);
- ✅ [remove-useless-tuples](#remove-useless-tuples);
- ✅ [reverse-comparison](#reverse-comparison);
- ✅ [shorten-import](#shorten-import);
- ✅ [split-tuples](#split-tuples);

## Config

```json
{
    "rules": {
        "type-checker/add-missing-arrow": "on",
        "type-checker/add-missing-colon": "on",
        "type-checker/add-missing-spaces": "on",
        "type-checker/add-missing-tuples": "on",
        "type-checker/apply": "on",
        "type-checker/apply-boolean-operator": "on",
        "type-checker/check-if-success-possible": "on",
        "type-checker/check-type-passed": "on",
        "type-checker/convert-arrow-to-checker": "on",
        "type-checker/merge-tuples": "on",
        "type-checker/remove-trailing-spaces": "on",
        "type-checker/remove-useless-arrow": "on",
        "type-checker/remove-useless-colon": "on",
        "type-checker/remove-useless-not": "on",
        "type-checker/remove-useless-path": "on",
        "type-checker/remove-useless-spaces": "on",
        "type-checker/remove-useless-success": "on",
        "type-checker/remove-useless-tuples": "on",
        "type-checker/reverse-comparison": "on",
        
        "type-checker/shorten-import": "on",
        "type-checker/split-tuples": "on"
    }
}
```

## add-missing-arrow

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/445ad139750e34f61ea228a6d9acde51/6b1806a6d3c05c03bbf55642672a1a2009e4e7b9).

### ❌ Example of incorrect code

```js
export const beforeIf = createTypeChecker([
    ['+: !', isInsideArray],
    ['-: parentPath ->', isCoupleLines],
]);
```

### ✅ Example of correct code

```js
export const beforeIf = createTypeChecker([
    ['+: -> !', isInsideArray],
    ['-: parentPath -> !', isCoupleLines],
]);
```

## add-missing-colon

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/97d38d9bee0586deb8c627c19e399a27/889646df2dcfcfe86f7eb0efb6e3ed5791701f58).

### ❌ Example of incorrect code

```js
export const beforeIf = createTypeChecker([
    ['+ -> !', isInsideArray],
    ['- parentPath ->', isCoupleLines],
]);
```

### ✅ Example of correct code

```js
export const beforeIf = createTypeChecker([
    ['+: -> !', isInsideArray],
    ['-: parentPath ->', isCoupleLines],
]);
```

## add-missing-spaces

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/2451cd51ebd3dfd20c32b6d22ca176b7/bd593860ff4bb2d66e06cf95bbe103cb1203129d).

### ❌ Example of incorrect code

```js
export const beforeIf = createTypeChecker([
    ['-:->!', isInsideArray],
    ['-:parentPath->', isCoupleLines],
]);
```

### ✅ Example of correct code

```js
export const beforeIf = createTypeChecker([
    ['-: -> !', isInsideArray],
    ['-: parentPath ->', isCoupleLines],
]);
```

## add-missing-tuples

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/9fdfda423df3af9b0f08541710706299/0259bba117997861fe7573bad5477282f4df8554).

### ❌ Example of incorrect code

```js
export const beforeIf = createTypeChecker([
    '- : -> !StringLiteral',
    '- : -> BlockStatement',
    '- : -> WrongType',
    ['- : ->', isBlockStatement],
    ['-', isBlockStatement],
]);
```

### ✅ Example of correct code

```js
export const beforeIf = createTypeChecker([
    ['- : -> !StringLiteral'],
    ['- : -> BlockStatement'],
    ['- : -> WrongType'],
    ['- : ->', isBlockStatement],
    ['-', isBlockStatement],
]);
```

## apply

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/a49f9b255cbf082fc226b4e04d6737dd/6980f0e1519d7e565b2556d351dc8a305c908d10).

Use a type checker instead of a top level predicate function made of `if` conditions or a boolean expression.

A function is converted only when every condition and every returned value can be written as a tuple, and the result stays a boolean. Local `const` declarations before the conditions are followed. A function with comments, several arguments or other statements stays as is.

☝️ *When a selector finds nothing, `-: selector -> !` fails the check without calling the function, and a selector does not throw where reading a property of `undefined` would.*

### ❌ Example of incorrect code

```js
const isOneImport = ({parentPath}) => {
    if (!parentPath.isImportDeclaration())
        return false;
    
    return parentPath.node.specifiers.length === 1;
};
```

### ✅ Example of correct code

```js
const isOneImport = createTypeChecker([
    ['-: parentPath -> !ImportDeclaration'],
    ['+: parentPath.node.specifiers.length', '=', 1],
]);
```

Two or more guards with a bare `return` at the start of a function are converted too.

### ❌ Example of incorrect code

```js
export const fix = (path) => {
    const {parentPath} = path;
    
    if (parentPath.isMemberExpression())
        return;
    
    if (!parentPath.isExpressionStatement())
        return;
    
    path.remove();
};
```

### ✅ Example of correct code

```js
const isMatch = createTypeChecker([
    '-: parentPath -> MemberExpression',
    '+: parentPath -> ExpressionStatement',
]);

export const fix = (path) => {
    const {parentPath} = path;
    
    if (!isMatch(path))
        return;
    
    path.remove();
};
```

## apply-boolean-operator

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/053946bd010f04ad87e148c648d3af32/a69e0182048d692747b34df94ac4ce0b47d49f33).

### ❌ Example of incorrect code

```js
const isNotMarked = createTypeChecker([
    ['-: node.async', not(Boolean)],
    ['-: __putout_promises_add_missing_async', Boolean],
    ['-: node.body.length', '!=', 0],
    ['+', Boolean],
]);
```

### ✅ Example of correct code

```js
const isNotMarked = createTypeChecker([
    ['-: node.async -> -'],
    ['-: __putout_promises_add_missing_async -> +'],
    ['-: node.body.length -> +'],
    ['+ -> +'],
]);
```

## check-if-success-possible

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/4164addec1e1b2bb93ad7caf3ed13ad8/b04dc172f4094ea6b6902ec54deee779aba6b944).
When you have only negative branch defined in type checker it never never succeeds (`+`), and always returns false.

Consider adding success branch, or remove type checker.

☝️ *This rule has no autofix, because most likely tests will fail after auto fix,
and instead of observing code with a problem, you will first see failed tests,
and then after some searches determine that there is a wrong auto fix.*

### ❌ Example of incorrect code

```js
const isSimple = createTypeChecker([
    '-: -> SpreadElement',
    '-: -> Identifier',
    '-: -> !CallExpression',
]);

const isSimpleAfterObject = createTypeChecker([
    ['-', isSimple],
    ['-', callWithNext(isObjectExpression)],
    ['-', callWithPrev(isObjectExpression)],
]);
```

### ✅ Example of correct code

Possible fix:

```js
const isSimple = createTypeChecker([
    '-: -> SpreadElement',
    '-: -> Identifier',
    '+: -> !CallExpression',
]);

const isSimpleAfterObject = createTypeChecker([
    ['-', isSimple],
    ['-', callWithNext(isObjectExpression)],
    ['+', callWithPrev(isObjectExpression)],
]);
```

## check-type-passed

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/9b35f5f2f23bece832f0f87c929d30e2/b08df8ef8ce6c2a03bceebe6119846c45a78a119).

☝️ *This rule has no autofix, because most likely tests will fail after auto fix,
and instead of observing code with a problem, you will first see failed tests,
and then after some searches determine that there is a wrong auto fix.*

### ❌ Example of incorrect code

```js
export const beforeIf = createTypeChecker([
    ['- : -> WrongType'],
]);
```

### ✅ Example of correct code

Here is possible correct code:

```js
export const beforeIf = createTypeChecker([
    ['- : -> Identifier'],
]);
```

## convert-arrow-to-checker

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/e2a444cb961dd695602053a4beb3fb31/9dab363d0166f7cbbeef6043a4f3721fc841c928).

Use the `selector -> !` syntax of a type checker instead of an arrow function that checks a part of the node.

Works for a `'+'` or `'-'` tuple with an arrow that has an expression body: a call of a function with a plain name and one argument, optionally negated with `!`. The argument is a chain of properties and non-negative indexes that starts from the parameter of the arrow, a name or a destructured object. Anything else (a block body, several arguments, `.at(-1)`, a string key) stays an arrow.

☝️ *The checker calls the function with the node found by the selector. When the selector finds nothing, `-: selector -> !` fails the check without calling the function, while the arrow would have called it with `undefined`.*

### ❌ Example of incorrect code

```js
const isSingleChain = createTypeChecker([
    ['-: node.expressions.length', '!=', 1],
    ['-', ({node}) => !isChainExpression(node.expressions[0])],
]);

const isReady = createTypeChecker([
    ['-', ({node}) => !isIdentifier(node.callee)],
    ['+', (path) => isCall(path.parentPath)],
]);
```

### ✅ Example of correct code

```js
const isSingleChain = createTypeChecker([
    ['-: node.expressions.length', '!=', 1],
    ['-: node.expressions.0 -> !', isChainExpression],
]);

const isReady = createTypeChecker([
    ['-: node.callee -> !Identifier'],
    ['+: parentPath', isCall],
]);
```

## merge-tuples

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/7351b8359ac3da967e9b4b80d49b51da/74de1543f6e129f6e22f38e2eb597abce6c122a6).

### ❌ Example of incorrect code

```js
export const isNewlineAfterComma = createTypeChecker([
    ['+: -> !', isObjectExpression],
    ['+: ->', isStringLiteral],
    ['+', isStringLiteral],
]);
```

### ✅ Example of correct code

```js
export const isNewlineAfterComma = createTypeChecker([
    ['+: -> !ObjectExpression'],
    ['+: -> StringLiteral'],
    ['+: StringLiteral'],
]);
```

## remove-trailing-spaces

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/91d33e39485c31e76b534ad8447ba4db/abca8d21ad6edc1f6fed23edb05fa166677f11d6).

### ❌ Example of incorrect code

```js
export const beforeIf = createTypeChecker([
    ['-: parentPath -> ', isCoupleLines],
]);
```

### ✅ Example of correct code

```js
export const beforeIf = createTypeChecker([
    ['-: parentPath ->', isCoupleLines],
]);
```

## remove-useless-arrow

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/c12c37b793192eadb60fac332d95cc3b/3f4aa557c65897f4967712f30e51c29483feddc8).

### ❌ Example of incorrect code

```js
const isTwoLongStringsInsideArray = createTypeChecker([
    ['-: -> !', isTwoLongStrings],
    ['+: parentPath -> -> ArrayExpression'],
]);
```

### ✅ Example of correct code

```js
const isTwoLongStringsInsideArray = createTypeChecker([
    ['-: -> !', isTwoLongStrings],
    ['+: parentPath -> ArrayExpression'],
]);
```

## remove-useless-colon

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/49a35399bd43d56bfd0221b3a0ace3b0/3ff3bdc8cb5f2a06786e9b616252d1b5f506dd73).

### ❌ Example of incorrect code

```js
export const beforeIf = createTypeChecker([
    ['+:', isInsideArray],
    ['-:', isCoupleLines],
]);
```

### ✅ Example of correct code

```js
export const beforeIf = createTypeChecker([
    ['+', isInsideArray],
    ['-', isCoupleLines],
]);
```

## remove-useless-not

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/051b981021fd1e048b675106f0850211/2022b9797125016d4e5c5e6b5d4e066ab2e103ad).

### ❌ Example of incorrect code

```js
export const beforeIf = createTypeChecker([
    ['-: -> !+'],
    ['+: -> !-'],
]);
```

### ✅ Example of correct code

```js
export const beforeIf = createTypeChecker([
    ['-: -> -'],
    ['+: -> +'],
]);
```

## remove-useless-path

Selector always starts from `path`, so it can be `parentPath.`, or `node.`, but never `path.`, since it is self reference.

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/ef8e1dc1036a4a2fcc99b32c3dc661e2/bc43a082dc9cb5ed8a8afe6964174f0d1be2e1c1).

### ❌ Example of incorrect code

```js
export const beforeIf = createTypeChecker([
    ['-: path.parentPath -> ', isCoupleLines],
]);
```

### ✅ Example of correct code

```js
export const beforeIf = createTypeChecker([
    ['-: parentPath -> ', isCoupleLines],
]);
```

## remove-useless-spaces

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/2e90aa74898a496b488f9c369801b47a/fbd700d965952e80588ec61054b3ed7aee4d17a2).

### ❌ Example of incorrect code

```js
export const beforeIf = createTypeChecker([
    ['- : -> !', isInsideArray],
]);
```

### ✅ Example of correct code

```js
export const beforeIf = createTypeChecker([
    ['-: -> !', isInsideArray],
]);
```

## remove-useless-success

When the last route is a bare success (`+ -> +`), the fail route before it that checks a negated type is redundant: invert it into a success route and remove the trailing one.

### ❌ Example of incorrect code

```js
const isSingleMethod = createTypeChecker([
    ['-: -> !ObjectExpression'],
    ['-: node.properties.length', '!=', 1],
    ['-: node.properties.0 -> !ObjectMethod'],
    ['+ -> +'],
]);

const isSupportedReference = createTypeChecker([
    ['-: parent -> !BinaryExpression'],
    ['-: parent.operator -> !', isPlusOrMinus],
    ['+: -> +'],
]);

const isSupportedBinding = createTypeChecker([
    ['-: constantViolations.length', '>', 0],
    ['-: referencePaths.length', '=', 0],
    ['+: -> +'],
]);
```

### ✅ Example of correct code

```js
const isSingleMethod = createTypeChecker([
    ['-: -> !ObjectExpression'],
    ['-: node.properties.length', '!=', 1],
    ['+: node.properties.0 -> ObjectMethod'],
]);

const isSupportedReference = createTypeChecker([
    ['-: parent -> !BinaryExpression'],
    ['+: parent.operator ->', isPlusOrMinus],
]);

const isSupportedBinding = createTypeChecker([
    ['-: constantViolations.length', '>', 0],
    ['+: referencePaths.length', '!=', 0],
]);
```

## remove-useless-tuples

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/f53f386b607115e0a96f7e294e34761e/cefd72aba4fcade59bbf8faa59739bac5c2fe057).

### ❌ Example of incorrect code

```js
export const allStrings = createTypeChecker([
    ['- : -> BlockStatement'],
    ['- : -> WrongType'],
]);
```

### ✅ Example of correct code

```js
export const allStrings = createTypeChecker([
    '- : -> BlockStatement',
    '- : -> WrongType',
]);
```

## reverse-comparison

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/ae2335d32022de240e918ce077144767/f25c5a11f746fe532f81adede991286cb77d1b11).

### ❌ Example of incorrect code

```js
const isMoreThenMaxElementLengthInOneLine = createTypeChecker([
    ['-: node.elements.length -> !', '<', 2],
    ['-: node.elements.length -> !', '>', 2],
    ['-: node.elements.length -> !', '>=', 2],
    ['-: node.elements.length -> !', '<=', 2],
]);
```

### ✅ Example of correct code

```js
const isMoreThenMaxElementLengthInOneLine = createTypeChecker([
    ['-: node.elements.length', '>=', 2],
    ['-: node.elements.length', '<=', 2],
    ['-: node.elements.length', '<', 2],
    ['-: node.elements.length', '>', 2],
]);
```

# @putout/plugin-vue [![NPM version][NPMIMGURL]][NPMURL]

[NPMIMGURL]: https://img.shields.io/npm/v/@putout/plugin-vue.svg?style=flat&longCache=true
[NPMURL]: https://npmjs.org/package/@putout/plugin-vue "npm"

🐊[**Putout**](https://github.com/coderaiser/putout) plugin adds ability to improve `*.vue` files. Works with [`@putout/processor-vue`](https://github.com/coderaiser/putout/tree/master/packages/processor-vue). *Not bundled*.

## Install

```
npm i @putout/plugin-vue -D
```

## Rules

- ✅ [apply-define-async-component](#apply-define-async-component);
- ✅ [convert-set](#convert-set);
- ✅ [convert-to-pseudo-class](#convert-to-pseudo-class);
- ✅ [convert-transition-classes](#convert-transition-classes);
- ✅ [remove-compiler-imports](#remove-compiler-imports);
- ✅ [rename-destroy-hooks](#rename-destroy-hooks);
- ✅ [rename-scoped-slots](#rename-scoped-slots);

## Config

```json
{
    "processors": ["vue"],
    "plugins": ["vue"],
    "rules": {
        "vue/apply-define-async-component": "on",
        "vue/convert-set": "on",
        "vue/convert-to-pseudo-class": "on",
        "vue/convert-transition-classes": "on",
        "vue/remove-compiler-imports": "on",
        "vue/rename-destroy-hooks": "on",
        "vue/rename-scoped-slots": "on"
    }
}
```

## apply-define-async-component

> Since **Vue 3.0** async components should be wrapped in `defineAsyncComponent()`.
>
> (c) [Async Components](https://v3-migration.vuejs.org/breaking-changes/async-components.html)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/6a15ea2f5fb3d8187416ff35e5e42757/1be3c0b20859a9199b6f7906b6f9457c90d65984).

### ❌ Example of incorrect code

```js
export default {
    components: {
        Modal: () => import('./modal.vue'),
    },
};
```

### ✅ Example of correct code

```js
import {defineAsyncComponent} from 'vue';

export default {
    components: {
        Modal: defineAsyncComponent(() => import('./modal.vue')),
    },
};
```

## convert-set

> `Vue.set()` and `this.$set()` are removed in **Vue 3.0**, reactivity works with plain assignment.
>
> (c) [Removed APIs](https://v3-migration.vuejs.org/breaking-changes/)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/88956d8b5e45c96d6736528c9561195d/4604bd3159a86832de2ebb392bdc10632907464b).

### ❌ Example of incorrect code

```js
Vue.set(state.list, index, value);
this.$set(this.user, 'name', name);
```

### ✅ Example of correct code

```js
state.list[index] = value;
this.user.name = name;
```

## convert-to-pseudo-class

> The `::v-deep` combinator, `>>>` and `/deep/` are deprecated in **Vue 3.0**, `:slotted()` and `:global()` replace `::v-slotted()` and `::v-global()`.
>
> (c) [RFC 0023: Scoped Styles Changes](https://github.com/vuejs/rfcs/blob/master/active-rfcs/0023-scoped-styles-changes.md)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/50bd7d03374d94ca88cc19e61ff0eba5/e935f7ed5a13001ca0f003f043f7e805378e3f25).

### ❌ Example of incorrect code

```css
.a ::v-deep .b {
    margin: 0;
}

.c >>> .d {
    margin: 0;
}

::v-slotted(.e) {
    margin: 0;
}

::v-global(.f) {
    margin: 0;
}
```

### ✅ Example of correct code

```css
.a :deep(.b) {
    margin: 0;
}

.c :deep(.d) {
    margin: 0;
}

:slotted(.e) {
    margin: 0;
}

:global(.f) {
    margin: 0;
}
```

## convert-transition-classes

> Since **Vue 3.0** transition classes `v-enter` and `v-leave` are renamed to `v-enter-from` and `v-leave-from`.
>
> (c) [Transition Class Change](https://v3-migration.vuejs.org/breaking-changes/transition.html)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/97d5f287743bde97e69baa589ca5e887/3e81b55459a1c7f854ee570b5a9034f5d24954e2).

### ❌ Example of incorrect code

```css
.v-enter {
    opacity: 0;
}

.v-leave {
    opacity: 1;
}
```

### ✅ Example of correct code

```css
.v-enter-from {
    opacity: 0;
}

.v-leave-from {
    opacity: 1;
}
```

## remove-compiler-imports

> Since **Vue 3.2** compiler macros do not need to be imported, the compiler warns about such import.
>
> (c) [`<script setup>`](https://vuejs.org/api/sfc-script-setup.html)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/96e8e676b43f2f3e6b5169de74355f9d/76a6d2ece65789431311c198910b9cce0e8c83a2).

### ❌ Example of incorrect code

```js
import {ref, defineProps} from 'vue';

defineProps();
ref();
```

### ✅ Example of correct code

```js
import {ref} from 'vue';

defineProps();
ref();
```

## rename-destroy-hooks

> In **Vue 3.0** `beforeDestroy` and `destroyed` are renamed to `beforeUnmount` and `unmounted`.
>
> (c) [Breaking Changes](https://v3-migration.vuejs.org/breaking-changes/)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/bee72b54991def1714639a440e55290a/08201c9056c1c433fd3fdf5a4dc4a4dd93a03b10).

### ❌ Example of incorrect code

```js
export default {
    beforeDestroy() {},
    destroyed() {},
};
```

### ✅ Example of correct code

```js
export default {
    beforeUnmount() {},
    unmounted() {},
};
```

## rename-scoped-slots

> `this.$scopedSlots` is removed in **Vue 3.0**, use `this.$slots`.
>
> (c) [Slots Unification](https://v3-migration.vuejs.org/breaking-changes/slots-unification.html)

Checkout in 🐊[**Putout Editor**](https://putout.cloudcmd.io/#/gist/aa2e8bd88b46e314d22505a6cde1f920/7242047c8e4e3083c7b680bb238669f769ff152b).

### ❌ Example of incorrect code

```js
const slot = this.$scopedSlots.default;
```

### ✅ Example of correct code

```js
const slot = this.$slots.default;
```

## License

MIT

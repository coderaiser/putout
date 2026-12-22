<template><div/></template>

<style scoped>
a {
    color: v-bind(color);
}

:deep(.b) {
    color: red;
}

:slotted(.c) {
    color: red;
}

::v-deep(.d) {
    color: red;
}
</style>

<style>
.a ::v-deep .b {
    color: red;
}
</style>

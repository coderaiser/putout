const isValue = (path) => compareAny(path, [
    'const __a = __b',
    'let __a = __b',
    'var __a = __b',
]);

const isValue = (path) => compare(path, 'const __a = __b') || compare(path, 'let __a = __b');

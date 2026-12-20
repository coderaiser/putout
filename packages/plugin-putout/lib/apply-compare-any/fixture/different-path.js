const isValue = (path) => compare(path, 'const __a = __b') || compare(node, 'let __a = __b');

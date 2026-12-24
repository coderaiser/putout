export function isA(path) {
    return path.isIdentifier() || path.isStringLiteral();
}

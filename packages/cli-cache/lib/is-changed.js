import {join} from 'node:path';
import {readdir as _readdir} from 'node:fs/promises';
import {tryToCatch} from 'try-to-catch';

const isScope = (name) => name.startsWith('@');

export default async (fileCache, {findUp}) => {
    const result = await Promise.all([
        isNodeModulesChanged(fileCache, {
            findUp,
        }),
        isEslintChanged(fileCache, {
            findUp,
        }),
    ]);
    
    const trueCount = result.filter(Boolean).length;
    
    return Boolean(trueCount);
};

export async function isNodeModulesChanged(fileCache, {findUp, readdir = _readdir}) {
    const packagePath = await findUp('node_modules');
    
    if (!packagePath)
        return false;
    
    const [, names = []] = await tryToCatch(readdir, packagePath);
    const paths = [packagePath];
    
    for (const name of names.filter(isScope)) {
        paths.push(join(
            packagePath,
            name,
        ));
    }
    
    const changed = [];
    
    for (const path of paths) {
        changed.push(isChanged(path, fileCache));
    }
    
    return changed.includes(true);
}

// https://eslint.org/docs/user-guide/configuring#configuration-file-formats
export async function isEslintChanged(fileCache, {findUp}) {
    const name = await findUp([
        '.eslintrc.json',
        '.eslintrc.js',
        '.eslintrc.cjs',
        '.eslintrc.yaml',
        '.eslintrc.yml',
        'eslint.config.js',
        'eslint.config.mjs',
        'eslint.config.cjs',
        'eslint.config.ts',
        'eslint.config.mts',
        'eslint.config.cts',
    ]);
    
    if (!name)
        return false;
    
    return isChanged(name, fileCache);
}

function isChanged(name, fileCache) {
    const options = {};
    const places = [];
    
    const can = fileCache.canUseCache(name, options);
    
    fileCache.setInfo(name, places, options);
    fileCache.reconcile();
    
    return !can;
}

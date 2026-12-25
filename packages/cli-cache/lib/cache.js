import process from 'node:process';
import {unlink as _unlink} from 'node:fs/promises';
import {createFromFile as _createFromFile} from 'file-entry-cache';
import {createTypeChecker} from '@putout/type-checker';
import _murmur from 'imurmurhash';
import stringify from 'json-stable-stringify-without-jsonify';
import {tryCatch} from 'try-catch';
import {tryToCatch} from 'try-to-catch';
import isNoDefinition from './is-no-definition.js';
import isParserError from './is-parser-error.js';
import containEslintPlugin from './contain-eslint-plugin.js';
import _isChanged from './is-changed.js';
import {findCacheDir as _findCacheDir} from './find-cache-dir.js';

const optionsHashCache = new WeakMap();
const nodeVersion = process.version;

const {assign} = Object;
const returns = (a) => () => a;

const defaultCache = {
    getPlaces: returns([]),
    setInfo: returns(),
    removeEntry: returns(),
    reconcile: returns(),
    canUseCache: returns(false),
};

export const createCache = async (overrides = {}) => {
    const {
        cache,
        fresh,
        version,
        again,
        createFromFile = _createFromFile,
        unlink = _unlink,
        findCachePath = _findCachePath,
        findCacheDir = _findCacheDir,
        isChanged = _isChanged,
        murmur = _murmur,
    } = overrides;
    
    const name = await findCachePath({
        findCacheDir,
    });
    
    if (!name)
        return defaultCache;
    
    if (fresh)
        await tryToCatch(unlink, name);
    
    if (!cache)
        return defaultCache;
    
    const [error, fileCache] = tryCatch(createFromFile, name);
    
    if (error) {
        if (again)
            return defaultCache;
        
        await tryToCatch(unlink, name);
        
        return createCache({
            cache,
            fresh,
            version,
            createFromFile,
            again: true,
        });
    }
    
    const getOptionsHash = createGetOptionsCache({
        version,
        murmur,
    });
    
    const {findUp} = await import('./find-up.js');
    const extendedCache = extendCache(fileCache, getOptionsHash);
    
    if (!await isChanged(extendedCache, {findUp}))
        return extendedCache;
    
    await tryToCatch(unlink, name);
    
    const emptyCache = extendCache(createFromFile(name), getOptionsHash);
    await isChanged(emptyCache, {
        findUp,
    });
    
    return emptyCache;
};

const extendCache = (fileCache, getOptionsHash) => assign(fileCache, {
    getPlaces: getPlaces({
        fileCache,
    }),
    getOptionsHash,
    setInfo: setInfo({
        fileCache,
        getOptionsHash,
    }),
    canUseCache: canUseCache({
        fileCache,
        getOptionsHash,
    }),
});

export const _defaultCache = defaultCache;

const getPlaces = ({fileCache}) => (name) => fileCache.getFileDescriptor(name).meta.data.places;

const setInfo = ({fileCache, getOptionsHash}) => (name, places, options, {fix} = {}) => {
    if (containEslintPlugin(places))
        return;
    
    if (isNoDefinition(places))
        return;
    
    if (isParserError(places))
        return;
    
    const {meta} = fileCache.getFileDescriptor(name);
    
    meta.data = {};
    
    meta.data.optionsHash = getOptionsHash(options);
    meta.data.places = places;
    meta.data.fix = fix;
    meta.data.mtime = meta.mtime;
};

const isOutdated = ({meta}) => meta.mtime !== meta.data.mtime;
const isUnfixed = ({meta}, {fix}) => fix && !meta.data.fix;
const isOtherOptions = ({meta}, {options, getOptionsHash}) => meta.data.optionsHash !== getOptionsHash(options);

const isClean = createTypeChecker([
    ['-: -> !', Boolean],
    ['-: changed', Boolean],
    ['-: meta.data -> !', Boolean],
    ['-', isOutdated],
    ['-', isUnfixed],
    ['-', isOtherOptions],
    ['+: meta.data.places.length -> !', Boolean],
]);

const canUseCache = ({fileCache, getOptionsHash}) => (name, options, {fix} = {}) => {
    const descriptor = fileCache.getFileDescriptor(name);
    
    return isClean(descriptor, {
        fix,
        options,
        getOptionsHash,
    });
};

const hash = (a, murmur) => murmur(a)
    .result()
    .toString(36);

const createGetOptionsCache = ({version, murmur}) => (options) => {
    if (!optionsHashCache.has(options))
        optionsHashCache.set(options, hash(`${version}_${nodeVersion}_${stringify(options)}`, murmur));
    
    return optionsHashCache.get(options);
};

async function _findCachePath({findCacheDir}) {
    const cacheDir = await findCacheDir({
        name: 'putout',
    });
    
    if (cacheDir)
        return `${cacheDir}/places.json`;
    
    return '';
}

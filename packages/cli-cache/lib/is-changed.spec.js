import {test, stub} from 'supertape';
import isChanged, {
    isEslintChanged,
    isNodeModulesChanged,
} from './is-changed.js';

test('putout: cli: cache files: is changed: isNodeModulesChanged: cannot find', async (t) => {
    const fileCache = {
        canUseCache: stub(),
        setInfo: stub(),
        reconcile: stub(),
    };
    
    const findUp = stub();
    
    const result = await isNodeModulesChanged(fileCache, {
        findUp,
    });
    
    t.notOk(result);
    t.end();
});

test('putout: cli: cache files: is changed: isNodeModulesChanged', async (t) => {
    const fileCache = {
        canUseCache: stub(),
        setInfo: stub(),
        reconcile: stub(),
    };
    
    const findUp = stub().returns('xx');
    
    const result = await isNodeModulesChanged(fileCache, {
        findUp,
    });
    
    t.ok(result);
    t.end();
});

test('putout: cli: cache files: is changed: isEslintChanged: cannot find', async (t) => {
    const fileCache = {
        canUseCache: stub(),
        setInfo: stub(),
        reconcile: stub(),
    };
    
    const findUp = stub();
    
    const result = await isEslintChanged(fileCache, {
        findUp,
    });
    
    t.notOk(result);
    t.end();
});

test('putout: cli: cache files: is changed: isEslintChanged', async (t) => {
    const fileCache = {
        canUseCache: stub(),
        setInfo: stub(),
        reconcile: stub(),
    };
    
    const findUp = stub().returns('xxx');
    
    const result = await isEslintChanged(fileCache, {
        findUp,
    });
    
    t.ok(result);
    t.end();
});

test('putout: cli: cache files: is changed', async (t) => {
    const fileCache = {
        canUseCache: stub(),
        setInfo: stub(),
        reconcile: stub(),
    };
    
    const findUp = stub();
    
    const result = await isChanged(fileCache, {
        findUp,
    });
    
    t.notOk(result);
    t.end();
});

test('putout: cli: cache files: is changed: isEslintChanged: flat config', async (t) => {
    const fileCache = {
        canUseCache: stub(),
        setInfo: stub(),
        reconcile: stub(),
    };
    
    const findUp = stub();
    
    await isEslintChanged(fileCache, {
        findUp,
    });
    
    const [names] = findUp.args[0];
    
    t.match(names, 'eslint.config.js');
    t.end();
});

test('putout: cli: cache files: is changed: isNodeModulesChanged: scope', async (t) => {
    const fileCache = {
        canUseCache: stub().returns(true),
        setInfo: stub(),
        reconcile: stub(),
    };
    
    const findUp = stub().returns('/node_modules');
    const readdir = stub().returns(['@putout', 'try-catch']);
    
    await isNodeModulesChanged(fileCache, {
        findUp,
        readdir,
    });
    
    const expected = [
        ['/node_modules', {}],
        ['/node_modules/@putout', {}],
    ];
    
    t.deepEqual(fileCache.canUseCache.args, expected);
    t.end();
});

test('putout: cli: cache files: is changed: isNodeModulesChanged: scope: changed', async (t) => {
    const fileCache = {
        canUseCache: (name) => !name.endsWith('@putout'),
        setInfo: stub(),
        reconcile: stub(),
    };
    
    const findUp = stub().returns('/node_modules');
    const readdir = stub().returns(['@putout']);
    
    const result = await isNodeModulesChanged(fileCache, {
        findUp,
        readdir,
    });
    
    t.ok(result);
    t.end();
});

import {operator} from 'putout';

const {
    compareAny,
    createTypeChecker,
    getBinding,
    isESM,
} = operator;

const not = (fn) => (...a) => !fn(...a);

const SOURCE = 'node:timers/promises';
const PROMISE = 'await new Promise((__a) => setTimeout(__a, __b))';

const PROMISE_BLOCK = `await new Promise((__a) => {
    setTimeout(__a, __b);
})`;

export const report = () => `Use 'await setTimeout()' instead of 'new Promise()'`;

export const match = () => ({
    [PROMISE]: (vars, path) => isApplicable(path),
    [PROMISE_BLOCK]: (vars, path) => isApplicable(path),
});

export const replace = () => ({
    [PROMISE]: 'await setTimeout(__b)',
    [PROMISE_BLOCK]: 'await setTimeout(__b)',
});

const isPromiseDeclared = (path) => Boolean(getBinding(path, 'Promise'));

const isResolveReused = (path) => {
    const executor = path.get('argument.arguments.0');
    const [param] = executor.node.params;
    const {referencePaths} = executor.scope.getOwnBinding(param.name);
    
    return referencePaths.length > 1;
};

const isPromisesImport = createTypeChecker([
    ['-: parentPath -> !ImportDeclaration'],
    ['+: parentPath.node.source.value', '=', SOURCE],
]);

const isDeclaredByOther = (path) => {
    const binding = getBinding(path, 'setTimeout');
    
    return binding && !isPromisesImport(binding.path);
};

const isNotCallee = (path) => path.key !== 'callee';

const isAwaitedCall = createTypeChecker([
    ['-', isNotCallee],
    ['+: parentPath.parentPath -> AwaitExpression'],
]);

const isPromise = (path) => compareAny(path, [PROMISE, PROMISE_BLOCK]);
const isInsidePromise = (path) => Boolean(path.find(isPromise));

const hasCallbackUsage = (path) => {
    const programPath = path.scope.getProgramParent().path;
    let result = false;
    
    programPath.traverse({
        ReferencedIdentifier(path) {
            if (path.node.name !== 'setTimeout' || path.scope.hasBinding('setTimeout'))
                return;
            
            if (isAwaitedCall(path) || isInsidePromise(path))
                return;
            
            result = true;
            path.stop();
        },
    });
    
    return result;
};

const isApplicable = createTypeChecker([
    ['-', not(isESM)],
    ['-', isPromiseDeclared],
    ['-', isResolveReused],
    ['-', isDeclaredByOther],
    ['-', hasCallbackUsage],
    ['+: -> AwaitExpression'],
]);

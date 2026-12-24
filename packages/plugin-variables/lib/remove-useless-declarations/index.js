import {types, operator} from 'putout';
import {isInitReassigned} from '../is-init-reassigned.js';

const {
    compare,
    getBinding,
    remove,
    replaceWith,
    createTypeChecker,
} = operator;

const {isIdentifier} = types;
const MAX_LENGTH = 20;

const isNotSingleReference = (path) => {
    const {name} = path.node.id;
    const binding = getBinding(path, name);
    
    return binding.referencePaths.length !== 1 || binding.constantViolations.length > 0;
};

const isSingleUse = createTypeChecker([
    ['-: -> !VariableDeclarator'],
    ['-: node.id -> !Identifier'],
    ['-', isNotSingleReference],
    ['+: -> VariableDeclarator'],
]);

const getBody = (path) => {
    const {body} = path.scope.block;
    
    if (!body)
        return [];
    
    return body.body || body;
};

export const report = () => `Avoid useless declarations`;

export const match = ({options}) => ({
    'return __a': ({__a}, path) => {
        const binding = path.scope.getAllBindings()[__a.name];
        
        if (!binding)
            return false;
        
        if (!isSingleUse(binding.path))
            return false;
        
        if (!isTakesOneLine(binding))
            return false;
        
        const next = binding.path.parentPath.getNextSibling();
        const [ref] = binding.referencePaths;
        
        return next === ref.parentPath;
    },
    '__a = __b': ({__a, __b}, path) => {
        if (!isIdentifier(__b))
            return false;
        
        const binding = path.scope.getAllBindings()[__b.name];
        
        if (!binding)
            return false;
        
        if (path.scope.uid !== binding.scope.uid)
            return false;
        
        if (!isSingleUse(binding.path))
            return false;
        
        if (isInitReassigned({declarationPath: binding.path, referencePath: path.get('right')}))
            return false;
        
        if (compare(__a, 'module.exports'))
            return false;
        
        if (compare(__a, 'module.exports.__'))
            return false;
        
        for (const node of getBody(path)) {
            if (node === path.parentPath.node)
                continue;
            
            if (node.type !== path.parentPath.type)
                continue;
            
            if (compare(node.expression.left, __a))
                return;
        }
        
        const {
            maxLength = MAX_LENGTH,
        } = options;
        
        if (maxLength < __a.loc?.end.column - __a.loc?.start.column)
            return false;
        
        return binding.path.get('id').isIdentifier();
    },
});

export const replace = () => ({
    'return __a': ({__a}, path) => {
        const binding = path.scope.getAllBindings()[__a.name];
        const [ref] = binding.referencePaths;
        
        replaceWith(ref, binding.path.node.init);
        remove(binding.path);
        
        return path;
    },
    '__a = __b': ({__b}, path) => {
        const binding = path.scope.getAllBindings()[__b.name];
        const [ref] = binding.referencePaths;
        
        replaceWith(ref, binding.path.node.init);
        remove(binding.path);
        
        return path;
    },
});

function isTakesOneLine(binding) {
    if (!binding.path.node.init)
        return false;
    
    const {loc} = binding.path.node.init;
    
    if (!loc)
        return false;
    
    const {start, end} = loc;
    
    return start.line === end.line;
}

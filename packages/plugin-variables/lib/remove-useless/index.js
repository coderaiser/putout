import {types, operator} from 'putout';
import {isInitReassigned} from '../is-init-reassigned.js';

const {
    remove,
    compare,
    createTypeChecker,
} = operator;

const {isArrowFunctionExpression} = types;

const isSupportedRight = createTypeChecker([
    ['-: -> !Identifier'],
    ['+: node.name', '!=', 'React'],
]);

const isSupportedBinding = createTypeChecker([
    ['-: constantViolations.length', '>', 0],
    ['-: references', '>', 1],
    ['-: path -> !VariableDeclarator'],
    ['-: path.node.id -> !Identifier'],
    ['+: path.node.init -> !MemberExpression'],
]);

const isNestedMemberExpression = (path) => {
    return path.isMemberExpression() && path.get('object').isMemberExpression();
};

export const report = ({idName}) => `Avoid useless variable declaration with name '${idName}'`;

export const fix = ({mainPath, path}) => {
    const {init} = path.node;
    remove(path);
    
    if (mainPath.isAssignmentExpression()) {
        mainPath.node.right = init;
        return;
    }
    
    mainPath.node.init = init;
};

export const traverse = ({push}) => ({
    AssignmentExpression(mainPath) {
        const leftPath = mainPath.get('left');
        const rightPath = mainPath.get('right');
        
        if (isNestedMemberExpression(leftPath))
            return;
        
        check({
            mainPath,
            rightPath,
            leftPath,
            push,
        });
    },
    VariableDeclarator(mainPath) {
        const leftPath = mainPath.get('id');
        const rightPath = mainPath.get('init');
        
        check({
            mainPath,
            leftPath,
            rightPath,
            push,
        });
    },
});

function check({mainPath, leftPath, rightPath, push}) {
    if (!isSupportedRight(rightPath))
        return;
    
    const {name} = rightPath.node;
    const binding = rightPath.scope.bindings[name];
    
    if (!binding)
        return;
    
    if (!isSupportedBinding(binding))
        return;
    
    if (compare(leftPath, binding.path.node.init))
        return;
    
    if (isInitReassigned({declarationPath: binding.path, referencePath: rightPath}))
        return;
    
    if (mainPath.isAssignmentExpression()) {
        const {init} = binding.path.node;
        
        if (isArrowFunctionExpression(init) && !init.params.length && !init.body.body.length)
            return;
    }
    
    const idName = binding.path.node.id.name;
    
    push({
        mainPath,
        idName,
        path: binding.path,
    });
}

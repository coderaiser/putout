import {types, operator} from 'putout';

const {remove, compare} = operator;
const {isArrowFunctionExpression} = types;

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
    if (!rightPath.isIdentifier())
        return;
    
    const {name} = rightPath.node;
    
    if (name === 'React')
        return;
    
    const binding = rightPath.scope.bindings[name];
    
    if (!binding)
        return;
    
    if (binding.constantViolations.length)
        return;
    
    if (binding.references > 1)
        return;
    
    if (!binding.path.isVariableDeclarator())
        return;
    
    if (!binding.path.get('id').isIdentifier())
        return;
    
    if (compare(leftPath, binding.path.node.init))
        return;
    
    if (binding.path.get('init').isMemberExpression())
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

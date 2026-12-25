import {
    template,
    operator,
    types,
} from 'putout';

const {
    identifier,
    callExpression,
    spreadElement,
    stringLiteral,
    objectProperty,
    isStatement,
    objectExpression,
} = types;

const {
    insertBefore,
    remove,
    getProperties,
    __json,
    createTypeChecker,
} = operator;

export const report = () => `Apply 'matchToFlat()'`;

const createMatchToFlat = template('export const match = %%match%%');

export const exclude = () => [
    __json,
];

export const fix = ({objects}) => {
    const statementPath = objects[0].find(isStatement);
    const match = objectExpression([]);
    let added = false;
    
    for (const object of objects) {
        const {filesPath, rulesPath} = getProperties(object, ['files', 'rules']);
        const {value} = filesPath.node.value.elements[0];
        
        match.properties.push(objectProperty(stringLiteral(value), rulesPath.node.value));
        
        if (!added) {
            added = true;
            const node = spreadElement(callExpression(identifier('matchToFlat'), [
                identifier('match'),
            ]));
            
            object.parentPath.node.elements.push(node);
        }
        
        remove(object);
    }
    
    insertBefore(statementPath, createMatchToFlat({
        match,
    }));
};

const isMatch = createTypeChecker([
    ['-: parentPath -> !ArrayExpression'],
    ['+: node.properties.length', '=', 2],
]);

export const traverse = ({push, pathStore, store}) => ({
    ObjectExpression(path) {
        if (!isMatch(path))
            return;
        
        const {filesPath, rulesPath} = getProperties(path, ['files', 'rules']);
        
        if (!filesPath || !rulesPath)
            return;
        
        pathStore(path);
    },
    'export const match = __'() {
        store('match', true);
    },
    Program: {
        exit(path) {
            if (store('match'))
                return;
            
            const objects = pathStore();
            
            if (!objects.length)
                return;
            
            push({
                path,
                objects,
            });
        },
    },
});

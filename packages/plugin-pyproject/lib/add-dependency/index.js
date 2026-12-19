import {operator, types} from 'putout';
import {getRequirements} from '../dependencies/index.js';
import {
    createRequirement,
    isSameName,
} from '../requirement/index.js';

const isMatchName = (name) => (current) => isSameName(current.node.value, name);
const isKeyValueMatch = (key) => (property) => property.key.value === key;

const {
    arrayExpression,
    objectExpression,
    objectProperty,
    stringLiteral,
} = types;

const {__toml} = operator;

const getKeys = ({group, dev}) => {
    if (group)
        return ['dependency-groups', group];
    
    if (dev)
        return [
            'dependency-groups',
            'dev',
        ];
    
    return ['project', 'dependencies'];
};

const findProperty = (object, key) => object.properties.find(isKeyValueMatch(key));

const ensureList = (root, keys) => {
    let current = root.node;
    
    for (const [index, key] of keys.entries()) {
        const isLast = index === keys.length - 1;
        const property = findProperty(current, key) || createProperty(current, key, isLast);
        
        current = property.value;
    }
    
    return current;
};

function createProperty(object, key, isLast) {
    const value = isLast ? arrayExpression([]) : objectExpression([]);
    const property = objectProperty(stringLiteral(key), value);
    
    object.properties.push(property);
    
    return property;
}

export const report = ({requirement, keys}) => `Add '${requirement}' to '${keys.join('.')}'`;

export const fix = ({path, requirement, keys}) => {
    const list = ensureList(path, keys);
    
    list.elements.push(stringLiteral(requirement));
};

export const traverse = ({push, options}) => ({
    [__toml](path) {
        const {
            name,
            version,
            exact,
        } = options;
        
        if (!name)
            return;
        
        const root = path.get('arguments.0');
        const exists = getRequirements(root).some(isMatchName(name));
        
        if (exists)
            return;
        
        push({
            path: root,
            keys: getKeys(options),
            requirement: createRequirement(name, version, {
                exact,
            }),
        });
    },
});

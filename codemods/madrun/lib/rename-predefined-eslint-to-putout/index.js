import {
    operator,
    types as t,
} from 'putout';

const {rename} = operator;

export const report = () => `"putout" should be used instead of "eslint", when predefined`;

export const fix = (path) => {
    rename(path, 'eslint', 'putout');
};

export const include = () => [
    'const __object = predefined',
];
export const filter = (path) => {
    const properties = path.get('declarations.0.id.properties');
    
    const {eslint, putout} = getPredefined(properties);
    
    if (!eslint || putout)
        return false;
    
    return !isRulesdir(eslint.scope.bindings);
};

function getPredefined(properties) {
    const result = {};
    
    for (const property of properties) {
        const key = property.get('key');
        
        if (key.isIdentifier({name: 'eslint'}))
            result.eslint = key;
        
        if (key.isIdentifier({name: 'putout'}))
            result.putout = key;
    }
    
    return result;
}

function isRulesdir({eslint}) {
    const {referencePaths} = eslint;
    
    for (const {parentPath} of referencePaths) {
        const argumentsPath = parentPath.get('arguments.0');
        
        for (const {key} of argumentsPath.node.properties) {
            if (t.isIdentifier(key, {name: 'rulesdir'}))
                return true;
        }
    }
    
    return false;
}

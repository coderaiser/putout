import {operator, template} from 'putout';

const {
    traverseProperties,
    getTemplateValues,
    createTypeChecker,
    __yaml,
} = operator;

const BUN_USES = 'oven-sh/setup-bun';

const BUN = template.ast(`({
    "uses": "${BUN_USES}@v2",
    "with": {
        "bun-version": "latest"
    }
})`);

delete BUN.extra;

const usesPackageManager = (value) => /(^|[\s;&|(])(npm|bunx?)\s/.test(value);

const isPackageManagerRun = createTypeChecker([
    ['-: node.value -> !StringLiteral'],
    ['+: node.value.value ->', usesPackageManager],
]);

function hasPackageManagerRun(stepsPathValue) {
    for (const runPath of traverseProperties(stepsPathValue, 'run')) {
        if (isPackageManagerRun(runPath))
            return true;
    }
    
    return false;
}

export const report = () => 'Install Bun';

export const fix = ({index, stepsPathValue}) => {
    stepsPathValue.node.elements.splice(index + 1, 0, BUN);
};

export const traverse = ({push}) => ({
    [__yaml](path) {
        const {__object} = getTemplateValues(path, __yaml);
        const [stepsPath] = traverseProperties(__object, 'steps');
        
        if (!stepsPath)
            return;
        
        const stepsPathValue = stepsPath.get('value');
        
        if (!hasPackageManagerRun(stepsPathValue))
            return;
        
        const steps = stepsPathValue.get('elements');
        
        for (const step of steps) {
            const uses = parseUses(step);
            
            if (uses.startsWith(BUN_USES))
                return;
        }
        
        for (const [index, step] of steps.entries()) {
            const uses = parseUses(step);
            
            if (!uses.startsWith('actions/checkout'))
                continue;
            
            push({
                index,
                stepsPathValue,
                path: step,
            });
            return;
        }
    },
});

function parseUses(step) {
    const properties = step.get('properties');
    
    for (const prop of properties) {
        const key = prop.get('key.value').node;
        
        if (key === 'uses')
            return prop.get('value.value').node;
    }
    
    return '';
}

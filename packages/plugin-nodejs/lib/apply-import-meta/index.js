import {operator} from 'putout';

const {compareAny, getBindingPath} = operator;

export const report = () => `Use 'import.meta' instead of 'fileURLToPath()'`;

export const match = () => ({
    'dirname(__filename)': (vars, path) => {
        const bindingPath = getBindingPath(path, '__filename');
        
        if (!bindingPath)
            return false;
        
        return compareAny(bindingPath, [
            'const __filename = fileURLToPath(import.meta.url)',
            'const __filename = import.meta.filename',
        ]);
    },
});

export const replace = () => ({
    'fileURLToPath(import.meta.url)': 'import.meta.filename',
    'dirname(__filename)': 'import.meta.dirname',
});

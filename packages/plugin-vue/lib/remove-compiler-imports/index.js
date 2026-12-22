import {operator} from 'putout';

const {remove} = operator;

const MACROS = [
    'defineEmits',
    'defineExpose',
    'defineModel',
    'defineOptions',
    'defineProps',
    'defineSlots',
    'withDefaults',
];

const isMacro = ({imported, local}) => MACROS.includes(imported?.name) && local.name === imported.name;

export const report = ({name}) => `Compiler macro "${name}" does not need to be imported`;

export const traverse = ({push}) => ({
    ImportDeclaration: (path) => {
        if (path.node.source.value !== 'vue')
            return;
        
        for (const specifier of path.get('specifiers'))
            if (isMacro(specifier.node))
                push({
                    path: specifier,
                    name: specifier.node.local.name,
                });
    },
});

export const fix = ({path}) => {
    const {parentPath} = path;
    
    remove(path);
    
    if (!parentPath.node.specifiers.length)
        remove(parentPath);
};

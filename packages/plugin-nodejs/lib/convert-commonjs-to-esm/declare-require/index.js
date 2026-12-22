import {operator, template} from 'putout';

const {
    getPathAfterImports,
    insertBefore,
} = operator;

export const report = () => `Declare 'require' in ESM`;

export const include = () => [
    'require(__a)',
];

export const filter = (path) => {
    if (path.scope.hasBinding('require'))
        return false;
    
    return !path.get('arguments.0').evaluate().confident;
};

export const fix = (path) => {
    const programPath = path.scope.getProgramParent().path;
    const afterImportPath = getPathAfterImports(programPath.get('body'));
    
    insertBefore(afterImportPath, template.ast.fresh('const require = createRequire(import.meta.url);'));
};

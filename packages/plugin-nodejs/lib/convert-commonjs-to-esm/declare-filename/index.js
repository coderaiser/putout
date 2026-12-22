import {operator, template} from 'putout';

const {
    getPathAfterImports,
    insertBefore,
} = operator;

export const report = () => `Declare '__filename' in ESM`;

export const include = () => [
    '__filename',
];

export const filter = ({scope}) => !scope.hasBinding('__filename');

export const fix = (path) => {
    const programPath = path.scope.getProgramParent().path;
    const afterImportPath = getPathAfterImports(programPath.get('body'));
    
    insertBefore(afterImportPath, template.ast.fresh('const __filename = import.meta.filename;'));
};

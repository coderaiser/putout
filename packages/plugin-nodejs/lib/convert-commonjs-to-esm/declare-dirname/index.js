import {operator, template} from 'putout';

const {
    getPathAfterImports,
    insertBefore,
} = operator;

export const report = () => `Declare '__dirname' in ESM`;

export const include = () => [
    '__dirname',
];

export const filter = ({scope}) => !scope.hasBinding('__dirname');

export const fix = (path) => {
    const programPath = path.scope.getProgramParent().path;
    const afterImportPath = getPathAfterImports(programPath.get('body'));
    
    insertBefore(afterImportPath, template.ast.fresh('const __dirname = import.meta.dirname;'));
};

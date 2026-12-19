import {operator} from 'putout';
import {getPath} from '../dependencies/index.js';

const {
    __toml,
    setLiteralValue,
} = operator;

export const report = ({version}) => `Set 'project.version' to '${version}'`;

export const fix = ({path, version}) => {
    setLiteralValue(path, version);
};

export const traverse = ({push, options}) => ({
    [__toml](path) {
        const {version} = options;
        
        if (!version)
            return;
        
        const root = path.get('arguments.0');
        const versionPath = getPath(root, ['project', 'version']);
        
        if (!versionPath?.isStringLiteral())
            return;
        
        if (versionPath.node.value === version)
            return;
        
        push({
            path: versionPath,
            version,
        });
    },
});

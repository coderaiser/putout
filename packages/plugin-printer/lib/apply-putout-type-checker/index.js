export const report = () => `Use '@putout/type-checker' instead of '@putout/printer/type-checker'`;

export const replace = () => ({
    'import {createTypeChecker} from "#type-checker"': 'import {createTypeChecker} from "@putout/type-checker"',
});

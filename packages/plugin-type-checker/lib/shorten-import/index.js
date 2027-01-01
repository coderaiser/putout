export const report = () => `Use '@putout/type-checker' instead of '@putout/printer/type-checker'`;

export const replace = () => ({
    'import {createTypeChecker} from "@putout/printer/type-checker"': 'import {createTypeChecker} from "@putout/type-checker"',
});

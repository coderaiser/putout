import {types} from 'putout';

const {isSpreadElement} = types;

export const report = () => `Avoid useless 'isUndefined'`;

export const match = () => ({
    '!isUndefined(__a)': (vars, {parentPath}) => {
        return isSpreadElement(parentPath.parentPath);
    },
});

export const replace = () => ({
    '!isUndefined(__a)': '__a',
});

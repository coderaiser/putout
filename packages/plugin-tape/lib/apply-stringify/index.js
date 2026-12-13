import {tryCatch} from 'try-catch';

const {parse} = JSON;

export const report = () => `Use 'stringify' instead of passing JSON string`;

const isJSON = ({__b}) => {
    const [error] = tryCatch(parse, __b.value);
    return !error;
};

export const match = () => ({
    'const __a = stub().returns("__b");': isJSON,
    'const __a = stub().resolves("__b");': isJSON,
});

export const replace = () => ({
    'const __a = stub().returns("__b");': ({__b}) => {
        return `const __a = stub().returns(stringify(${__b.value}))`;
    },
    'const __a = stub().resolves("__b");': ({__b}) => {
        return `const __a = stub().resolves(stringify(${__b.value}))`;
    },
});

import {tryCatch} from 'try-catch';

const {parse} = JSON;

export const report = () => `Use 'stringify' instead of passing JSON string`;

const isJSON = ({__c}) => {
    const [error] = tryCatch(parse, __c.value);
    return !error;
};

export const match = () => ({
    'const __a = stub().__b("__c");': isJSON,
});

export const replace = () => ({
    'const __a = stub().__b("__c");': ({__c}) => {
        return `const __a = stub().__b(stringify(${__c.value}))`;
    },
});

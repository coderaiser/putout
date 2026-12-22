import {types} from 'putout';

const {stringLiteral} = types;

const CLASSES = {
    'v-enter': 'v-enter-from',
    'v-leave': 'v-leave-from',
};

export const report = ({from, to}) => `Use ".${to}" instead of ".${from}"`;

export const traverse = ({push}) => ({
    'classSelector(__a)': (path) => {
        const {value} = path.node.arguments[0];
        
        if (CLASSES[value])
            push({
                path,
                from: value,
                to: CLASSES[value],
            });
    },
});

export const fix = ({path, to}) => {
    path.node.arguments[0] = stringLiteral(to);
};

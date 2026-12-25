import {types, operator} from 'putout';
import {isClient} from '../client.js';

const {identifier} = types;
const {createTypeChecker} = operator;

const NAMES = {
    $connect: 'connect',
    $disconnect: 'close',
};

export const report = () => `Use 'connect()' and 'close()' instead of '$connect()' and '$disconnect()'`;

export const include = () => [
    'CallExpression',
];

export const filter = createTypeChecker([
    ['-: node.callee.object -> !', isClient],
    ['+: node.callee.property.name', '=', '$connect'],
    ['+: node.callee.property.name', '=', '$disconnect'],
]);

export const fix = (path) => {
    const {callee} = path.node;
    callee.property = identifier(NAMES[callee.property.name]);
};

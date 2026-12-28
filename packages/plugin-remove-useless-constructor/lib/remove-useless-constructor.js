import {operator, types} from 'putout';

const isOnePassedArgument = (args) => (param, index) => isPassed(param, {
    arg: args[index],
});

const {
    isIdentifier,
    isSpreadElement,
} = types;

const {
    remove,
    createTypeChecker,
} = operator;

const isSameName = ({name}, {arg}) => isIdentifier(arg, {
    name,
});

const isSameIdentifier = createTypeChecker([
    ['-: -> !Identifier'],
    ['+', isSameName],
]);

const isArgumentMatch = ({argument}, {arg}) => isSameIdentifier(argument, {
    arg: arg.argument,
});

const hasNoSpreadArguments = (param, {arg}) => !isSpreadElement(arg);

const isSameRest = createTypeChecker([
    ['-: -> !RestElement'],
    ['-', hasNoSpreadArguments],
    ['+', isArgumentMatch],
]);

const isPassed = createTypeChecker([
    ['-: decorators -> +'],
    ['+', isSameIdentifier],
    ['+', isSameRest],
]);

const isSpreadArguments = createTypeChecker([
    ['-: node.params.length', '>', 0],
    ['-: node.body.body.0.expression.arguments.length', '!=', 1],
    ['-: node.body.body.0.expression.arguments.0 -> !SpreadElement'],
    [
        '+: node.body.body.0.expression.arguments.0.argument.name',
        '=',
        'arguments',
    ],
]);

const isDifferentCount = ({node}) => {
    const {params} = node;
    const args = node.body.body[0].expression.arguments;
    
    return params.length !== args.length;
};

const isEveryPassed = ({node}) => {
    const args = node.body.body[0].expression.arguments;
    
    return node.params.every(isOnePassedArgument(args));
};

const isSameArguments = createTypeChecker([
    ['-', isDifferentCount],
    ['+', isEveryPassed],
]);

export const report = () => `Avoid useless constructor`;

export const fix = (path) => {
    remove(path);
};

export const include = () => [
    'ClassMethod',
];

export const filter = createTypeChecker([
    ['-: node.key.name', '!=', 'constructor'],
    ['-: node.body.body.length', '>', 1],
    ['-: node.accessibility -> +'],
    ['-: node.body.body.0.expression.callee -> !Super'],
    ['+', isSpreadArguments],
    ['+', isSameArguments],
]);

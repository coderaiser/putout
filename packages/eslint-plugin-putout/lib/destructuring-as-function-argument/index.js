export const category = 'destructuring';
export const report = () => 'Keep curly braces on one line when you use destructuring as function argument';

const splitType = ({node, text}) => {
    const {typeAnnotation} = node;
    
    if (!typeAnnotation)
        return [text, ''];
    
    const end = typeAnnotation.range[0] - node.range[0];
    
    return [
        text.slice(0, end),
        text.slice(end),
    ];
};

export const filter = ({node, text}) => {
    const [braces] = splitType({
        node,
        text,
    });
    
    return /\n/.test(braces);
};

export const fix = ({node, text}) => {
    const [braces, type] = splitType({
        node,
        text,
    });
    
    const line = braces
        .replace(/\n/g, '')
        .replace(/ /g, '')
        .replace(/,/g, ', ')
        .replace(', }', '}');
    
    return `${line}${type}`;
};

export const include = () => [
    'ArrowFunctionExpression > .params[type=ObjectPattern]',
    'FunctionExpression > .params[type=ObjectPattern]',
    'FunctionDeclaration > .params[type=ObjectPattern]',
];

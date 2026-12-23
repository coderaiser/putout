import {types, operator} from 'putout';

const {
    createTypeChecker,
    remove,
} = operator;

const {isFunctionDeclaration} = types;

const not = (fn) => (...a) => !fn(...a);

export const report = () => `Avoid unreachable code`;

export const fix = ({siblings}) => {
    siblings.map(remove);
};

export const traverse = ({push}) => ({
    'ReturnStatement|ThrowStatement'(path) {
        let nextPath = path;
        
        while (nextPath.parentPath?.isBlockStatement()) {
            const siblings = nextPath
                .getAllNextSiblings()
                .filter(not(isFunctionDeclaration));
            
            const prevPath = nextPath;
            
            nextPath = nextPath.parentPath;
            
            if (!siblings.length)
                continue;
            
            const {argument} = path.node;
            
            if (checkFirstSibling({argument, siblings}))
                continue;
            
            push({
                path: prevPath,
                siblings,
            });
        }
    },
});

const checkFirstSibling = createTypeChecker([
    '-: argument -> +',
    '+: siblings.0 -> BlockStatement',
    '+: siblings.0 -> ExpressionStatement',
]);

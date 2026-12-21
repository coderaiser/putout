import process from 'node:process';
import {tryCatch} from 'try-catch';
import {ignores} from 'putout/ignores';
import {parseOptions} from 'putout/parse-options';
import {
    findPlaces,
    transform,
    print,
    parse,
} from 'putout';
import {parseError} from './parse-error.js';
import {
    isVue,
    getScriptBlocks,
    getPosition,
    wrapCode,
} from './vue.js';

const cwd = process.cwd();
const EMPTY_VISITORS = {};

export const putoutSync = ({context, options}) => {
    const name = context.filename;
    const resultOptions = parseOptions({
        name,
        options,
    });
    
    if (ignores(cwd, name, resultOptions))
        return EMPTY_VISITORS;
    
    const source = context.sourceCode;
    
    if (isVue(source)) {
        for (const block of getScriptBlocks(source))
            lint({
                context,
                resultOptions,
                text: block.text,
                isTS: block.isTS,
                getPosition: (position) => getPosition(position, block),
                createFix: createVueFix({
                    block,
                    resultOptions,
                }),
            });
        
        return EMPTY_VISITORS;
    }
    
    lint({
        context,
        resultOptions,
        text: source.text,
        isTS: true,
        getPosition: (position) => position,
        createFix: createFix({
            source,
            resultOptions,
        }),
    });
    
    return EMPTY_VISITORS;
};

const lint = ({context, resultOptions, text, isTS, getPosition, createFix}) => {
    const node = context.sourceCode.ast;
    
    const [errorParser, ast] = tryCatch(parse, text, {
        isTS,
    });
    
    if (errorParser)
        return context.report({
            message: `${parseError(errorParser)} (parser)`,
            node,
        });
    
    const [error, places = []] = tryCatch(findPlaces, ast, resultOptions);
    
    if (error)
        return context.report({
            message: `${parseError(error)} (putout)`,
            node,
        });
    
    for (const {rule, message, position} of places) {
        const loc = getPosition(position);
        
        context.report({
            message: `${message} (${rule})`,
            fix: createFix(ast),
            loc: {
                start: loc,
                end: loc,
            },
        });
    }
};

const createVueFix = ({block, resultOptions}) => (ast) => (fixer) => {
    transform(ast, resultOptions);
    
    return fixer.replaceTextRange(block.range, wrapCode(block.text, print(ast)));
};

const createFix = ({source, resultOptions}) => (ast) => (fixer) => {
    const includeComments = true;
    const lastToken = source.getLastToken(source.ast, {
        includeComments,
    });
    
    transform(ast, resultOptions);
    
    const [, last] = lastToken.range;
    const code = print(ast);
    
    return fixer.replaceTextRange([0, last], code);
};

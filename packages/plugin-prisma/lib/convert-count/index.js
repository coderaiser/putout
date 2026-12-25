import {createQueryRule} from '../query.js';
import {whereSteps} from '../where.js';
import {join} from '../shape.js';
import {
    awaitExpression,
    call,
    callback,
    identifier,
    memberExpression,
    object,
} from '../ast.js';

const wrap = (node, param) => {
    const count = call(identifier(param), 'count');
    const aggregate = call(node, 'aggregate', [
        callback(param, object([
            ['total', count],
        ])),
    ]);
    
    const result = awaitExpression(aggregate);
    
    result.extra = {
        parenthesized: true,
    };
    
    return memberExpression(result, identifier('total'));
};

export const {
    report,
    include,
    filter,
    fix,
} = createQueryRule({
    report: `Use 'aggregate()' instead of 'count()'`,
    methods: {
        count: {
            wrap,
            allowed: ['where'],
            steps: (args, param) => join(whereSteps(args.where, param)),
        },
    },
});

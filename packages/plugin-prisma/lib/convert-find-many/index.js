import {createQueryRule} from '../query.js';
import {whereSteps} from '../where.js';
import {
    distinctSteps,
    includeSteps,
    join,
    orderSteps,
    selectSteps,
} from '../shape.js';
import {
    getEntries,
    isObjectExpression,
} from '../ast.js';

const cursorSteps = ({cursor, skip, orderBy}) => {
    if (!cursor)
        return skip
            ? [
                ['offset', [skip]],
            ]
            : [];
    
    if (skip?.value !== 1 || !orderBy)
        return null;
    
    const entries = getEntries(cursor);
    const order = getEntries(orderBy);
    
    if (entries?.length !== 1 || entries[0][0] !== order?.[0]?.[0] || isObjectExpression(entries[0][1]))
        return null;
    
    return [
        ['cursor', [cursor]],
    ];
};

export const {
    report,
    include,
    filter,
    fix,
} = createQueryRule({
    report: `Use 'all()' instead of 'findMany()'`,
    methods: {
        findMany: {
            allowed: [
                'where',
                'select',
                'include',
                'orderBy',
                'distinct',
                'cursor',
                'skip',
                'take',
            ],
            steps: (args, param) => join(whereSteps(args.where, param), selectSteps(args.select), includeSteps(args.include), orderSteps(args.orderBy, param), distinctSteps(args.distinct), cursorSteps(args), args.take ? [
                ['limit', [args.take]],
            ] : [], [
                [
                    'all',
                    [],
                ],
            ]),
        },
    },
});

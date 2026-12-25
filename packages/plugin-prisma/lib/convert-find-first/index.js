import {createQueryRule} from '../query.js';
import {whereSteps} from '../where.js';
import {
    includeSteps,
    join,
    orderSteps,
    selectSteps,
} from '../shape.js';

const create = (name) => ({
    allowed: [
        'where',
        'select',
        'include',
        'orderBy',
    ],
    steps: (args, param) => join(whereSteps(args.where, param), selectSteps(args.select), includeSteps(args.include), orderSteps(args.orderBy, param), [
        [
            name,
            [],
        ],
    ]),
});

export const {
    report,
    include,
    filter,
    fix,
} = createQueryRule({
    report: `Use 'first()' instead of 'findFirst()'`,
    methods: {
        findFirst: create('first'),
        findFirstOrThrow: create('firstOrThrow'),
    },
});

import {createQueryRule} from '../query.js';
import {whereSteps} from '../where.js';
import {
    includeSteps,
    join,
    selectSteps,
} from '../shape.js';

const create = (name) => ({
    allowed: [
        'where',
        'select',
        'include',
    ],
    required: ['where'],
    steps: (args, param) => join(whereSteps(args.where, param), selectSteps(args.select), includeSteps(args.include), [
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
    report: `Use 'where().first()' instead of 'findUnique()'`,
    methods: {
        findUnique: create('first'),
        findUniqueOrThrow: create('firstOrThrow'),
    },
});

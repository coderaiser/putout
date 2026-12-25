import {createQueryRule} from '../query.js';
import {whereSteps} from '../where.js';
import {
    includeSteps,
    join,
    selectSteps,
} from '../shape.js';

const create = (name, {allowed, isCount}) => ({
    allowed,
    isCount,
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
    report: `Use 'where().deleteFirst()' instead of 'delete()'`,
    methods: {
        delete: create('deleteFirst', {
            allowed: [
                'where',
                'select',
                'include',
            ],
        }),
        deleteMany: create('deleteAndCount', {
            allowed: ['where'],
            isCount: true,
        }),
    },
});

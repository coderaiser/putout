import {createQueryRule} from '../query.js';
import {whereSteps} from '../where.js';
import {
    includeSteps,
    join,
    selectSteps,
} from '../shape.js';
import {isFlat} from '../data.js';

const create = (name, {allowed, isCount}) => ({
    allowed,
    isCount,
    required: ['where', 'data'],
    steps: (args, param) => isFlat(args.data)
        ? join(whereSteps(args.where, param), selectSteps(args.select), includeSteps(args.include), [
            [name, [args.data]],
        ])
        : null,
});

export const {
    report,
    include,
    filter,
    fix,
} = createQueryRule({
    report: `Use 'where().updateFirst()' instead of 'update()'`,
    methods: {
        update: create('updateFirst', {
            allowed: [
                'where',
                'data',
                'select',
                'include',
            ],
        }),
        updateMany: create('updateAndCount', {
            allowed: ['where', 'data'],
            isCount: true,
        }),
    },
});

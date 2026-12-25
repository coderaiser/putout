import {createQueryRule} from '../query.js';
import {
    includeSteps,
    join,
    selectSteps,
} from '../shape.js';
import {isFlat, isFlatList} from '../data.js';
import {
    isTrue,
    object,
    stringLiteral,
} from '../ast.js';

export const {
    report,
    include,
    filter,
    fix,
} = createQueryRule({
    report: `Use 'create()' without 'data'`,
    methods: {
        create: {
            allowed: [
                'data',
                'select',
                'include',
            ],
            required: ['data'],
            steps: (args) => isFlat(args.data)
                ? join(selectSteps(args.select), includeSteps(args.include), [
                    ['create', [args.data]],
                ])
                : null,
        },
        createMany: {
            allowed: [
                'data',
                'skipDuplicates',
            ],
            required: ['data'],
            isCount: true,
            steps: ({data, skipDuplicates}) => {
                if (!isFlatList(data))
                    return null;
                
                if (skipDuplicates && !isTrue(skipDuplicates))
                    return null;
                
                const options = skipDuplicates
                    ? [
                        object([
                            ['onConflict', stringLiteral('skip')],
                        ]),
                    ]
                    : [];
                
                return [
                    ['createAndCount', [data, ...options]],
                ];
            },
        },
    },
});

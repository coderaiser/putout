import {createQueryRule} from '../query.js';
import {parseWhere} from '../where.js';
import {
    includeSteps,
    join,
    selectSteps,
} from '../shape.js';
import {isFlat} from '../data.js';
import {
    arrayExpression,
    object,
    stringLiteral,
} from '../ast.js';

const getKey = ([key]) => stringLiteral(key);

export const {
    report,
    include,
    filter,
    fix,
} = createQueryRule({
    report: `Use 'upsert()' with 'conflictOn' instead of 'where'`,
    methods: {
        upsert: {
            allowed: [
                'where',
                'create',
                'update',
                'select',
                'include',
            ],
            required: [
                'where',
                'create',
                'update',
            ],
            steps: (args) => {
                const where = parseWhere(args.where, 'a');
                
                if (!where?.plain.length || where.conditions.length)
                    return null;
                
                if (!isFlat(args.create) || !isFlat(args.update))
                    return null;
                
                const conflictOn = arrayExpression(where.plain.map(getKey));
                
                return join(selectSteps(args.select), includeSteps(args.include), [
                    ['upsert', [
                        object([
                            ['create', args.create],
                            ['update', args.update],
                            ['conflictOn', conflictOn],
                        ]),
                    ]],
                ]);
            },
        },
    },
});

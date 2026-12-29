import {test, stub} from 'supertape';
import {createTypeChecker} from './type-checker.js';

test('@putout/operator-type-checker: createTypeChecker', (t) => {
    const node = {
        type: 'StringLiteral',
    };
    
    const is = createTypeChecker([
        '+: -> !Identifier',
    ]);
    
    const result = is(node);
    
    t.ok(result);
    t.end();
});

test('@putout/operator-type-checker: createTypeChecker: instrumentName', (t) => {
    const instrumentCoverage = stub();
    
    createTypeChecker(['+: -> !Identifier'], {
        instrumentCoverage,
    });
    
    const [, , {instrumentName}] = instrumentCoverage.args[0];
    
    t.equal(instrumentName, 'PUTOUT_INSTRUMENT');
    t.end();
});

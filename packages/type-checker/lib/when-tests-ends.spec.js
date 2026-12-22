import {test, stub} from 'supertape';
import {whenTestsEnds} from './when-tests-ends.js';

test('@putout/type-checker: when-tests-ends: log', (t) => {
    const log = stub();
    const report = stub().returns([
        0,
        '# 🌴 Checkers Covered',
    ]);
    
    whenTestsEnds({
        log,
        report,
    });
    
    const args = [
        '# 🌴 Checkers Covered',
    ];
    
    t.calledWith(log, args);
    t.end();
});

test('@putout/type-checker: when-tests-ends: code', (t) => {
    const log = stub();
    const report = stub().returns([
        1,
        '# 🌴 Checkers Covered',
    ]);
    
    const code = whenTestsEnds({
        log,
        report,
    });
    
    t.equal(code, 1);
    t.end();
});

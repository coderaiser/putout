import {test} from 'supertape';
import * as ownInstrument from 'happy-checker/instrument';
import * as ownReport from 'happy-checker/report';
import * as ownWhenTestsEnds from 'happy-checker/when-tests-ends';
import {instrument} from './instrument.js';
import {report} from './report.js';
import {whenTestsEnds} from './when-tests-ends.js';

test('@putout/type-checker: exports: instrument', (t) => {
    t.equal(instrument, ownInstrument.instrument);
    t.end();
});

test('@putout/type-checker: exports: report', (t) => {
    t.equal(report, ownReport.report);
    t.end();
});

test('@putout/type-checker: exports: when-tests-ends', (t) => {
    t.equal(whenTestsEnds, ownWhenTestsEnds.whenTestsEnds);
    t.end();
});

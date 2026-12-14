import {join} from 'node:path';
import {readFile} from 'node:fs/promises';
import test from 'supertape';
import {montag} from 'montag';
import {codeframe} from './codeframe.js';

const __dirname = import.meta.dirname;

test('putout: codeframe: undefined', (t) => {
    const result = codeframe({
        source: '',
        error: {},
    });
    
    t.notOk(result);
    t.end();
});

test('putout: codeframe: should return message', (t) => {
    const error = {
        message: 'some error is here',
    };
    
    const source = montag`
                
                function(a) {
                    return a;
                }
    
    `;
    
    const result = codeframe({
        source,
        error,
    });
    
    const expected = error.message;
    
    t.equal(result, expected);
    t.end();
});

test('putout: codeframe: not highlighted', async (t) => {
    const loc = {
        line: 2,
        column: 7,
    };
    
    const error = {
        message: 'some error is here',
        loc,
    };
    
    const source = montag`
          function(a) {
            return a;
          }
    `;
    
    const result = codeframe({
        source,
        error,
        highlightCode: false,
    });
    
    const expected = await readFile(join(__dirname, 'fixture', 'codeframe'), 'utf8');
    
    t.equal(result, expected);
    t.end();
});

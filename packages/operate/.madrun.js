import {run, cutEnv} from 'madrun';

const env = {
    PUTOUT_INSTRUMENT: 1,
    TYPE_CHECK: 1,
};

export default {
    'test': () => [env, `putout-test 'test/*.js' 'lib/**/*.spec.js'`],
    'test:dts': () => 'check-dts test/*.ts',
    'watch:test': async () => [env, `nodemon -w lib -w test -x "${await cutEnv('test')}"`],
    'lint': () => `putout .`,
    'fresh:lint': () => run('lint', '--fresh'),
    'lint:fresh': () => run('lint', '--fresh'),
    'fix:lint': () => run('lint', '--fix'),
    'coverage': async () => [env, `c8 ${await cutEnv('test')}`],
    'report': () => 'c8 report --reporter=lcov',
    'wisdom': () => run(['lint', 'coverage', 'test:dts']),
};

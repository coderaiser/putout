const a = require('a');

async function f() {
    await new Promise((resolve) => setTimeout(resolve, 100));
}

const [error] = await tryToCatch(enter);

if (error) {
    fail();
    return;
}

next();

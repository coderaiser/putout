const sortChars = (str) => [...str].sort(byCode).join('');

[...'hello'].sort(byCode);
[...`${a}-${b}`].sort(byCode);

const text = 'hello';
[...text].sort(byCode);

const sortCode = (code) => [...String(code)].sort(byCode).join('');

const sortChars = (str) => Array
    .from(str)
    .toSorted(byCode)
    .join('');

Array
    .from('hello')
    .toSorted(byCode);
Array
    .from(`${a}-${b}`)
    .toSorted(byCode);

const text = 'hello';
Array
    .from(text)
    .toSorted(byCode);

const sortCode = (code) => Array
    .from(String(code))
    .toSorted(byCode)
    .join('');

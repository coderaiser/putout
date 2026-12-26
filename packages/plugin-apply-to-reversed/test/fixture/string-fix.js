const reverse = (str) => Array
    .from(str)
    .toReversed()
    .join('');
const isPalindrome = (str) => str === Array
    .from(str)
    .toReversed()
    .join('');

Array
    .from('hello')
    .toReversed();
Array
    .from(`${a}-${b}`)
    .toReversed();

const text = 'hello';
Array
    .from(text)
    .toReversed();

const reverseCode = (code) => Array
    .from(String(code))
    .toReversed()
    .join('');

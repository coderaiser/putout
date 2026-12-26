const reverse = (str) => [...str].reverse().join('');
const isPalindrome = (str) => str === [...str].reverse().join('');

[...'hello'].reverse();
[...`${a}-${b}`].reverse();

const text = 'hello';
[...text].reverse();

const reverseCode = (code) => [...String(code)].reverse().join('');

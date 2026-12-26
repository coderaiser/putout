const getChars = (text: string) => Array
    .from(text)
    .toSorted(byCode);
const getItems = (items: string[]) => items.toSorted(byCode);

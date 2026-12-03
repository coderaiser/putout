const toCamel = (words) =>
    words[0].toLowerCase() +
    words
        .slice(1)
        .join('');

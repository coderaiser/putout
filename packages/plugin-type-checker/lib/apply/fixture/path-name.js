function isIndexWithThis(params) {
    if (params.length < 3)
        return false;
    
    const [first] = params;
    
    return first.isIdentifier({
        name: 'this',
    });
}

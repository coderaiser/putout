function outer(x) {
    function inner() {
        return 1;
    }
    
    return inner();
}

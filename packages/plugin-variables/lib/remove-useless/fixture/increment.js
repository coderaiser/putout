function next() {
    const current = id;

    id++;
    const result = current;

    return `${result}/${id}`;
}

let id = 0;

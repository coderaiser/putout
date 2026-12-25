type A<T> =
    T extends string
        ? B
        : C;

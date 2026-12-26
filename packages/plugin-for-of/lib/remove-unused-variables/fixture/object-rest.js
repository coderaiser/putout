for (const {fdcId, ...product} of PRODUCTS) {
    use(product);
}

for (const {...product} of PRODUCTS) {
    use(product);
}

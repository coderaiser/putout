this.session.enter(this.mode(), {
    email,
    password,
    ...consent && {
        consent,
        name: this.name,
    },
});

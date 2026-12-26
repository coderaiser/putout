this.session.enter(this.mode(), {
    email,
    password,
    ...!isUndefined(consent) && {
        consent,
        name: this.name,
    },
});

__putout_processor_css([
    rule(selector([
        classSelector('a'),
        combinator('/deep/'),
        classSelector('b'),
    ]), [
        declaration('margin', 0),
    ]),
]);

__putout_processor_css([
    rule(selector([
        classSelector('a'),
        combinator('>>>'),
        classSelector('b'),
        combinator('>>>'),
        classSelector('c'),
    ]), [
        declaration('margin', 0),
    ]),
]);

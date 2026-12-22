__putout_processor_css([
    rule(selector([
        classSelector('a'),
        combinator(' '),
        pseudoClassSelector('deep', selector([
            classSelector('b'),
        ])),
    ]), [
        declaration('margin', 0),
    ]),
]);

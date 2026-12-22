__putout_processor_css([
    rule(selector([
        pseudoClassSelector('deep', selector([
            classSelector('b'),
        ])),
    ]), [
        declaration('margin', 0),
    ]),
]);

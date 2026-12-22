__putout_processor_css([
    rule(selector([
        classSelector('a'),
        pseudoElementSelector('v-deep'),
        combinator(' '),
        classSelector('b'),
    ]), [
        declaration('margin', 0),
    ]),
]);

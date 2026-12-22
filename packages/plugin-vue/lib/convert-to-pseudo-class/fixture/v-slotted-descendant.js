__putout_processor_css([
    rule(selector([
        pseudoElementSelector('v-slotted'),
        combinator(' '),
        classSelector('a'),
    ]), [
        declaration('margin', 0),
    ]),
]);

__putout_processor_css([
    rule(selector([
        pseudoClassSelector('global', '.a .b'),
    ]), [
        declaration('margin', 0),
    ]),
]);

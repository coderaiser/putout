const isAnyMemberExpression = createTypeChecker([
    '+: -> MemberExpression',
    '+: -> OptionalMemberExpression',
]);

import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';

const {isLiteral} = types;

export const isSimple = createTypeChecker([
    ['+', isLiteral],
    ['+: -> Identifier'],
    ['+: -> MemberExpression'],
    ['+: -> OptionalMemberExpression'],
]);

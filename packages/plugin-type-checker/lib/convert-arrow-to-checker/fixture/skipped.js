// not a createTypeChecker call
const a = check([
    ['+', ({node}) => isCall(node.body)],
]);

// callee is not an identifier
const b = obj.createTypeChecker([
    ['+', ({node}) => isCall(node.body)],
]);

// first argument is not an array
const c = createTypeChecker(rules);

// hole instead of a tuple
const d = createTypeChecker([, ['+', isCall]]);

// not a two-element tuple
const e = createTypeChecker([
    ['-: node.length', '!=', 1],
    ['+: -> +'],
]);

// the first element is not a string
const f = createTypeChecker([
    [sign, ({node}) => isCall(node.body)],
]);

// the operation already has a selector
const g = createTypeChecker([
    ['+: node.body', ({node}) => isCall(node)],
]);

// the second element is not an arrow
const h = createTypeChecker([
    ['+', isCall],
]);

// block body
const i = createTypeChecker([
    ['+', ({node}) => {
        return isCall(node.body);
    }],
]);

// several params
const j = createTypeChecker([
    ['+', ({node}, options) => isCall(node.body)],
]);

// array pattern param
const k = createTypeChecker([
    ['+', ([node]) => isCall(node.body)],
]);

// default value in the param
const l = createTypeChecker([
    ['+', ({node = {}}) => isCall(node.body)],
]);

// computed key in the param
const m = createTypeChecker([
    ['+', ({[key]: node}) => isCall(node.body)],
]);

// string key in the param
const x = createTypeChecker([
    ['+', ({'node': current}) => isCall(current.body)],
]);

// rest element in the param
const n = createTypeChecker([
    ['+', ({...node}) => isCall(node.body)],
]);

// body is not a call
const o = createTypeChecker([
    ['+', ({node}) => node.body.length > 1],
]);

// double negation
const p = createTypeChecker([
    ['+', ({node}) => !!isCall(node.body)],
]);

// callee is not an identifier
const q = createTypeChecker([
    ['+', ({node}) => utils.isCall(node.body)],
]);

// not a single argument
const r = createTypeChecker([
    ['+', ({node}) => isCall(node.body, 1)],
]);

// the callee is one of the params
const s = createTypeChecker([
    ['+', (isCall) => isCall(isCall.node.body)],
]);

// the argument does not start from a param
const t = createTypeChecker([
    ['+', ({node}) => isCall(other.body)],
]);

// the argument is not a member chain
const u = createTypeChecker([
    ['+', ({node}) => isCall(node.body.at(-1))],
]);

// computed string key
const v = createTypeChecker([
    ['+', ({node}) => isCall(node['body'])],
]);

// negative index
const w = createTypeChecker([
    ['+', ({node}) => isCall(node.body[-1])],
]);

// private name
class Checker {
    #body;
    
    static create() {
        return createTypeChecker([
            ['+', ({node}) => isCall(node.#body)],
        ]);
    }
}

import {types, operator} from 'putout';

const {isRestElement} = types;
const {createTypeChecker} = operator;

const isProperty = createTypeChecker([
    '+: -> !RestElement',
]);

export const createObjectPattern = ({use}) => (path) => {
    const {properties} = path.node;
    
    if (!isRestElement(properties.at(-1)))
        return;
    
    for (const propertyPath of path.get('properties').filter(isProperty)) {
        const names = Object.keys(propertyPath.getBindingIdentifiers());
        
        for (const name of names)
            use(propertyPath, name);
    }
};

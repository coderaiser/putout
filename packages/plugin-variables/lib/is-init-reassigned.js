import {operator} from 'putout';

const {getBinding} = operator;

export const isInitReassigned = ({declarationPath, referencePath}) => {
    const initPath = declarationPath.get('init');
    
    if (!initPath.isIdentifier())
        return false;
    
    const binding = getBinding(declarationPath, initPath.node.name);
    
    if (!binding)
        return false;
    
    const {end} = declarationPath.node;
    const {start} = referencePath.node;
    
    return binding.constantViolations.some(({node}) => node.start > end && node.start < start);
};

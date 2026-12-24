import {operator, types} from 'putout';
import {createParseStep} from '../convert-typos-to-typos-ai/parse-step.js';

const {
    traverseProperties,
    getTemplateValues,
    __yaml,
} = operator;

const {
    objectExpression,
    stringLiteral,
    objectProperty,
} = types;

const parseName = createParseStep('name');
const parseUses = createParseStep('uses');

const NINGEN = 'coderaiser/ningen';

export const report = () => `Add 'Lint AI'`;

export const fix = ({index, stepsPathValue}) => {
    const name = objectProperty(stringLiteral('name'), stringLiteral('Lint AI'));
    const uses = objectProperty(stringLiteral('uses'), stringLiteral(`${NINGEN}@v1`));
    
    stepsPathValue.node.elements.splice(index, 0, objectExpression([name, uses]));
};

export const traverse = ({push}) => ({
    [__yaml]: (path) => {
        const {__object} = getTemplateValues(path, __yaml);
        const [stepsPath] = traverseProperties(__object, 'steps');
        
        if (!stepsPath)
            return;
        
        const stepsPathValue = stepsPath.get('value');
        const steps = stepsPathValue.get('elements');
        
        if (steps.some(isNingen))
            return;
        
        const index = steps.findIndex(isLint);
        
        if (index < 0)
            return;
        
        push({
            index,
            stepsPathValue,
            path: steps[index],
        });
    },
});

const isNingen = (step) => parseUses(step).startsWith(NINGEN);
const isLint = (step) => parseName(step) === 'Lint';

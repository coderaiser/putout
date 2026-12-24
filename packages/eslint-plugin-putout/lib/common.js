export const isCorrectLoc = (line, properties) => {
    for (const [i, prop] of properties.entries()) {
        if (prop.loc.start.line < i + line + 1)
            return false;
    }
    
    return true;
};

export const getIndent = ({node, getText}) => {
    const {column} = node.loc.start;
    const [indent] = getText(node, column)
        .slice(0, column)
        .match(/^\s*/);
    
    return indent;
};

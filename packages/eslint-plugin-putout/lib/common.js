export const isCorrectLoc = (line, properties) => {
    for (const [i, prop] of properties.entries()) {
        if (prop.loc.start.line < i + line + 1)
            return false;
    }
    
    return true;
};

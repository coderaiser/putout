const isDiff = (a, b) => b - a;
const FIELDS = [
    'setup',
    'match',
    'visit',
    'report',
    'find',
];

const round = (a) => Math.round(a * 1000) / 1000;
const getFieldValue = (field) => (rule) => rule[field];

export const getAnomalies = (rules) => {
    const thresholds = {};
    
    for (const field of FIELDS) {
        const values = rules
            .map(getFieldValue(field))
            .filter(Boolean)
            .map(round);
        
        const threshold = getOtsuThreshold(values);
        
        thresholds[field] = threshold || null;
    }
    
    const flags = [];
    
    for (const rule of rules) {
        const set = new Set();
        
        for (const field of FIELDS) {
            const threshold = thresholds[field];
            
            if (!threshold)
                continue;
            
            const fieldValue = round(rule[field]);
            
            if (fieldValue >= threshold)
                set.add(field);
        }
        
        flags.push(set);
    }
    
    return {
        thresholds,
        flags,
    };
};

export const getOtsuThreshold = (values) => {
    const n = values.length;
    
    if (n < 3)
        return null;
    
    const sorted = values.toSorted(isDiff);
    
    if (sorted[0] === sorted[n - 1])
        return null;
    
    let total = 0;
    
    for (const value of sorted) {
        total += value;
    }
    
    let best = {
        variance: -1,
        k: 0,
    };
    
    let head = 0;
    
    for (let k = 1; k < n; k++) {
        head += sorted[k - 1];
        
        if (sorted[k - 1] === sorted[k])
            continue;
        
        const mean1 = head / k;
        const mean2 = (total - head) / (n - k);
        const variance = k / n * ((n - k) / n) * (mean1 - mean2) ** 2;
        
        if (variance > best.variance)
            best = {
                variance,
                k,
            };
    }
    
    if (best.k > n / 2)
        return null;
    
    return sorted[best.k - 1];
};

/**
 * Validates the input JSON based on strict criteria.
 * @param {any} data - The parsed JSON data.
 * @returns {object} - { isValid: boolean, error: string | null }
 */
export const validateJSON = (data) => {
    if (data === null || (typeof data === 'object' && Object.keys(data).length === 0)) {
        return { isValid: false, error: "Input is empty." };
    }

    // Check for Raw Arrays (Arrays containing only primitives)
    if (Array.isArray(data)) {
        const isRawArray = data.every(item => typeof item !== 'object' || item === null);
        if (isRawArray) {
            return { isValid: false, error: "Raw arrays are not supported. Please provide a structured object." };
        }
    }

    // Check for Meaningless Keys or Structural Only
    const checkKeys = (obj) => {
        if (typeof obj !== 'object' || obj === null) return true;

        const keys = Object.keys(obj);
        const meaningless = keys.filter(k => k.length === 1 && /^[a-zA-Z]$/.test(k));
        const structural = keys.filter(k => ['x', 'y', 'width', 'height', 'top', 'left'].includes(k.toLowerCase()));

        if (meaningless.length > 0 && meaningless.length === keys.length) {
            return "Meaningless keys detected (e.g., single letters).";
        }
        if (structural.length > 0 && structural.length === keys.length) {
            return "Structural data detected (layout coordinates).";
        }

        for (const key of keys) {
            const result = checkKeys(obj[key]);
            if (typeof result === 'string') return result;
        }
        return true;
    };

    const keyCheck = checkKeys(data);
    if (typeof keyCheck === 'string') {
        return { isValid: false, error: keyCheck };
    }

    // Check for Binary Data (Long Base64 strings)
    const checkBinary = (obj) => {
        if (typeof obj === 'string') {
            if (obj.length > 100 && !obj.includes(' ') && /^[A-Za-z0-9+/=]+$/.test(obj)) {
                return "Potential binary data detected.";
            }
        }
        if (typeof obj === 'object' && obj !== null) {
            for (const key in obj) {
                const res = checkBinary(obj[key]);
                if (res) return res;
            }
        }
        return null;
    };

    const binaryCheck = checkBinary(data);
    if (binaryCheck) {
        return { isValid: false, error: binaryCheck };
    }

    return { isValid: true, error: null };
};

/**
 * Converts JSON to "Toon" narrative format.
 * @param {any} data - The JSON data.
 * @param {number} level - Current nesting level (1 for top-level).
 * @returns {string} - The converted text.
 */
export const jsonToToon = (data, level = 1, options = { delimiter: 'comma', showLengthMarkers: false }) => {
    if (data === null) return "Data not available";
    if (data === undefined) return "";

    const { delimiter = 'comma', showLengthMarkers = false } = options;

    const getSeparator = (d) => {
        switch (d) {
            case 'tab': return '\t';
            case 'pipe': return ' | ';
            case 'narrative': return ' is ';
            case 'comma':
            default: return ', ';
        }
    };

    const separator = getSeparator(delimiter);

    let output = "";

    if (Array.isArray(data)) {
        data.forEach(item => {
            if (typeof item === 'object' && item !== null) {
                const itemText = jsonToToon(item, level + 1, options);
                output += `- ${itemText.replace(/\n/g, '\n  ')}\n`;
            } else {
                let line = formatValue(item);
                if (showLengthMarkers) line = `${line} #${line.length}`;
                output += `- ${line}\n`;
            }
        });
        return output.trim();
    }

    if (typeof data === 'object') {
        Object.entries(data).forEach(([key, value]) => {
            const headingPrefix = "#".repeat(level);

            if (Array.isArray(value) || (typeof value === 'object' && value !== null)) {
                output += `\n${headingPrefix} ${capitalize(key)}\n`;
                output += jsonToToon(value, level + 1, options) + "\n";
            } else {
                let line = `${capitalize(key)}${separator}${formatValue(value)}`;
                if (delimiter === 'narrative') line += '.';

                if (showLengthMarkers) {
                    line = `${line} #${line.length}`;
                }
                output += `${line}\n`;
            }
        });
        return output.trim();
    }

    return String(data);
};

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const formatValue = (val) => {
    if (val === null) return "Data not available";
    return String(val);
};

/**
 * Parses the error object to return a detailed error message with line and column numbers.
 * @param {Error} error - The error object.
 * @param {string} input - The raw JSON input string.
 * @returns {string} - Formatted error message.
 */
export const getDetailedError = (error, input) => {
    if (!input) return `❌ ${error.message}`;

    // Try to extract position from the error message (V8 style)
    const match = error.message.match(/at position (\d+)/);

    if (match) {
        const position = parseInt(match[1], 10);

        // Calculate line and column
        let line = 1;
        let column = 1;

        for (let i = 0; i < position && i < input.length; i++) {
            if (input[i] === '\n') {
                line++;
                column = 1;
            } else {
                column++;
            }
        }

        return `❌ ${error.message} (line ${line}, column ${column})`;
    }

    return `❌ ${error.message}`;
};

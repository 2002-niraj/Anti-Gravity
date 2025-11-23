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
export const jsonToToon = (data, level = 0, options = { showLengthMarkers: false }) => {
    if (data === null) return "Data not available";
    if (data === undefined) return "";

    // Always use Tree View
    return jsonToTree(data, level, options).trim();
};

/**
 * Converts JSON to Tree View format.
 */
const jsonToTree = (data, level = 0, options = {}) => {
    const { showLengthMarkers = false, delimiter = ',' } = options;
    const indent = "  ".repeat(level);

    let output = "";

    if (Array.isArray(data)) {
        data.forEach((item, index) => {
            // Add blank line between array items (grouping)
            if (index > 0) output += "\n";

            if (typeof item === 'object' && item !== null) {
                output += jsonToTree(item, level, options);
            } else {
                let val = formatValue(item);
                let line = `${indent}${val}`;
                if (showLengthMarkers) line = `${line} #${line.length}`;
                output += `\n${line}`;
            }
        });
        return output;
    }

    if (typeof data === 'object' && data !== null) {
        const entries = Object.entries(data);
        entries.forEach(([key, value]) => {
            // Check if it's an object or array (nested)
            if (typeof value === 'object' && value !== null) {
                let line = `${indent}${key},`;
                if (showLengthMarkers) line = `${line} #${line.length}`;
                output += `\n${line}`;
                output += jsonToTree(value, level + 1, options);
            } else {
                // Primitive value
                let val = formatValue(value);
                // Ensure no space after delimiter if it's a comma, based on user example "shiva,nalla"
                // But wait, user example "niranjan,unemployed" has no space.
                // User example: "shiva,nalla" -> "shiva,nalla"
                // User example: "niranjan,unemployed" -> "niranjan,unemployed"
                // My previous code had `${key}${delimiter} ${val}` (with space).
                // The user request shows "shiva,nalla" (no space).
                // I will remove the space.
                let line = `${indent}${key}${delimiter}${val}`;
                if (showLengthMarkers) line = `${line} #${line.length}`;
                output += `\n${line}`;
            }
        });
        return output;
    }

    return formatValue(data);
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

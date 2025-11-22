/**
 * Calculates token metrics for input and output.
 * Estimates 1 token approx 4 characters.
 * @param {string} input - The input JSON string.
 * @param {string} output - The output Toon string.
 * @returns {object} - { inputTokens, outputTokens, saved, efficiency }
 */
export const calculateMetrics = (input, output) => {
    const inputTokens = Math.ceil(input.length / 4);
    const outputTokens = Math.ceil(output.length / 4);
    const saved = inputTokens - outputTokens;
    const efficiency = inputTokens > 0 ? ((saved / inputTokens) * 100).toFixed(1) : 0;

    return {
        inputTokens,
        outputTokens,
        saved,
        efficiency
    };
};

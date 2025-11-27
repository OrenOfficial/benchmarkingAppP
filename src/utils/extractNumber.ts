export function extractNumberFromString(input: string): number | null {
	// Remove all non-digit characters from the input string
	const numericString = input.replace(/\D/g, "");

	// Convert the numeric string to a number
	const numericValue = Number.parseInt(numericString, 10);

	// Return the numeric value
	return Number.isNaN(numericValue) ? null : numericValue;
}

export function add(numbers: string): number {
	if (numbers === "") return 0;
	// Replace newlines with commas for uniform splitting
	const normalized = numbers.replace(/\n/g, ',');
	const numArray = normalized
		.split(',')
		.filter(n => n.length > 0)
		.map(n => Number(n))

    const negatives = numArray.filter(n => n < 0);
    if(negatives.length > 0) {
        throw new Error(`Negatives not allowed: ${negatives.join(", ")}`);
    }
    const res = numArray.reduce((acc, curr) => acc + curr, 0);
    if(Number.isNaN(res)) {
        return 0;
    }
	return res;
}

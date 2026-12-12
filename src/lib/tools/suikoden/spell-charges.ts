export type SpellCharges = [number, number, number, number];

const suikoden1Thresholds: [number, SpellCharges][] = [
	[0, [0, 0, 0, 0]],
	[16, [1, 0, 0, 0]],
	[26, [2, 0, 0, 0]],
	[36, [3, 0, 0, 0]],
	[41, [3, 1, 0, 0]],
	[51, [4, 1, 0, 0]],
	[61, [4, 2, 0, 0]],
	[71, [5, 2, 0, 0]],
	[76, [5, 2, 1, 0]],
	[81, [5, 3, 1, 0]],
	[91, [5, 3, 2, 0]],
	[96, [6, 3, 2, 0]],
	[101, [6, 4, 2, 0]],
	[111, [6, 4, 3, 0]],
	[121, [7, 4, 3, 0]],
	[124, [7, 5, 3, 0]],
	[131, [7, 5, 4, 1]],
	[141, [8, 5, 4, 1]],
	[144, [8, 5, 4, 2]],
	[146, [8, 6, 4, 2]],
	[151, [8, 6, 5, 2]],
	[156, [8, 6, 5, 3]],
	[161, [8, 7, 5, 3]],
	[166, [8, 7, 6, 3]],
	[169, [8, 7, 6, 4]],
	[171, [9, 7, 6, 4]],
	[176, [9, 8, 6, 4]],
	[184, [9, 8, 6, 5]],
	[189, [9, 8, 7, 5]],
	[194, [9, 9, 7, 5]],
	[201, [9, 9, 7, 6]],
	[206, [9, 9, 8, 6]],
	[216, [9, 9, 8, 7]],
	[221, [9, 9, 9, 7]],
	[231, [9, 9, 9, 8]],
	[241, [9, 9, 9, 9]]
];

const suikoden2Thresholds: [number, SpellCharges][] = [
	[0, [1, 0, 0, 0]],
	[15, [2, 0, 0, 0]],
	[30, [3, 1, 0, 0]],
	[45, [4, 1, 0, 0]],
	[55, [4, 2, 0, 0]],
	[60, [5, 2, 1, 0]],
	[75, [6, 3, 1, 0]],
	[95, [7, 3, 1, 0]],
	[100, [7, 4, 2, 1]],
	[115, [8, 4, 2, 1]],
	[125, [8, 5, 2, 1]],
	[135, [9, 5, 2, 1]],
	[140, [9, 5, 3, 1]],
	[150, [9, 6, 3, 1]],
	[160, [9, 6, 3, 2]],
	[175, [9, 7, 4, 2]],
	[200, [9, 8, 5, 3]],
	[220, [9, 9, 6, 4]],
	[240, [9, 9, 7, 4]],
	[250, [9, 9, 7, 5]]
];

function chargesAt(magic: number, thresholds: [number, SpellCharges][]) {
	let charges = thresholds[0][1];
	for (const [minimum, value] of thresholds) {
		if (magic < minimum) break;
		charges = value;
	}
	return charges;
}

export const suikoden1SpellCharges = (magic: number) => chargesAt(magic, suikoden1Thresholds);
export const suikoden2SpellCharges = (magic: number) => chargesAt(magic, suikoden2Thresholds);

export function formatSpellChargeRange(minimum: SpellCharges, maximum: SpellCharges) {
	return minimum
		.map((value, index) => (value === maximum[index] ? String(value) : `${value}–${maximum[index]}`))
		.join(' / ');
}

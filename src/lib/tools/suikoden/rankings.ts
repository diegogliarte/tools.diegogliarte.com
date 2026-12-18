export type RankingGame = 1 | 2;

export type RankingCandidate = {
	id: string;
	name: string;
	portrait: string;
	game: RankingGame;
	attack: number | null;
	hp: number;
	defense: number;
	magicDefense: number | null;
	speed: number;
	skill: number;
	magic: number;
	luck: number;
	range: 'S' | 'M' | 'L';
	spellValue: number;
	openRuneSlots: number;
	fixedRunes: string[];
	bestAffinity: number;
	armorRank: number;
	shield: boolean;
};

export type RankingEntry = RankingCandidate & { score: number; summary: string; tooltip: string };
export type RoleRanking = { id: string; label: string; formula: string; entries: RankingEntry[] };

const magicRuneTerms = [
	'Fire',
	'Rage',
	'Water',
	'Flowing',
	'Wind',
	'Cyclone',
	'Lightning',
	'Thunder',
	'Earth',
	'Resurrection',
	'Pale Gate',
	'Bright Shield',
	'Black Sword',
	'Soul Eater',
	'Blue Drop',
	'Shining Wind',
	'White Saint'
];

export const physicalRuneMultipliers: Record<string, number> = {
	'Falcon Rune': 3,
	'Shrike Rune': 2,
	'Blaze Rune': 2,
	'Gadget Rune': 1.5,
	'Falcon Orb': 2,
	'Shrike Orb': 2,
	'Twin Ring Orb': 1.5,
	'Fire Dragon Orb': 1.5,
	'White Tiger Orb': 1.5,
	'Angry Dragon Orb': 1.25,
	'Spider Slay Orb': 1.1,
	'Groundhog Orb': 1.1
};

const rangeValue = { S: 0, M: 0.5, L: 1 };
const metricLabels: Record<string, string> = {
	potential: 'Rune-adjusted ATK',
	baseAttack: 'ATK',
	attack: 'Fixed-rune-adjusted ATK',
	speed: 'SPD',
	skill: 'SKL',
	luck: 'LUCK',
	range: 'Range',
	bulk: 'HP × DEF',
	spells: 'Weighted spell charges',
	extraSlots: 'Extra rune slots',
	hp: 'HP',
	defense: 'DEF',
	magicDefense: 'MDEF',
	armor: 'Armor rating',
	shield: 'Shield access',
	slots: 'Open rune slots'
};
const slotMultipliers = {
	1: [1, 1.25],
	2: [1, 1.5, 3, 6]
} as const;

function fixedPhysicalMultiplier(candidate: RankingCandidate) {
	return Math.max(1, ...candidate.fixedRunes.map((rune) => physicalRuneMultipliers[rune] ?? 1));
}

function runeBuildMultiplier(candidate: RankingCandidate) {
	const values = slotMultipliers[candidate.game];
	return Math.max(values[Math.min(candidate.openRuneSlots, values.length - 1)], fixedPhysicalMultiplier(candidate));
}

function hasMagicRune(candidate: RankingCandidate) {
	return candidate.fixedRunes.some((rune) => magicRuneTerms.some((term) => rune.includes(term)));
}

function percentile(rows: Record<string, number>[], key: string, value: number) {
	const values = rows.map((row) => row[key]).sort((a, b) => a - b);
	const below = values.filter((item) => item < value).length;
	const equal = values.filter((item) => item === value).length;
	return values.length === 1 ? 1 : (below + (equal - 1) / 2) / (values.length - 1);
}

function rank(
	candidates: RankingCandidate[],
	metrics: (candidate: RankingCandidate) => Record<string, number>,
	weights: Record<string, number>,
	summary: (candidate: RankingCandidate) => string,
	eligible: (candidate: RankingCandidate) => boolean = () => true
) {
	const rows = candidates.filter(eligible).map((candidate) => ({ candidate, values: metrics(candidate) }));
	const values = rows.map((row) => row.values);
	const maxPotential = Math.max(0, ...values.map((row) => row.potential ?? 0));
	return rows
		.map(({ candidate, values: row }) => ({
			...candidate,
			score: Object.entries(weights).reduce(
				(total, [key, weight]) =>
					total +
					(key === 'potential' && maxPotential > 0 ? row[key] / maxPotential : percentile(values, key, row[key])) *
						weight,
				0
			),
			summary: summary(candidate),
			tooltip: Object.entries(weights)
				.filter(([, weight]) => weight > 0)
				.map(([key, weight]) => {
					const value =
						key === 'range'
							? candidate.range
							: key === 'shield'
								? candidate.shield
									? 'Yes'
									: 'No'
								: Number(row[key].toFixed(2));
					return `${metricLabels[key]}: ${value} (${Number((weight * 100).toFixed(2))}%)`;
				})
				.join('\n')
		}))
		.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
		.slice(0, 10);
}

const rounded = (value: number) => Math.round(value);

export function computeRoleRankings(candidates: RankingCandidate[]): RoleRanking[] {
	const hasMagicDefense = candidates[0]?.game === 2;
	const physicalMetrics = (candidate: RankingCandidate) => ({
		potential: (candidate.attack ?? 0) * runeBuildMultiplier(candidate),
		baseAttack: candidate.attack ?? 0,
		speed: candidate.speed,
		skill: candidate.skill,
		luck: candidate.luck,
		range: rangeValue[candidate.range]
	});

	return [
		{
			id: 'physical',
			label: 'Physical attacker',
			formula: '65% (rune-adjusted ATK ÷ best rune-adjusted ATK) + 15% ATK + 5% SPD + 5% SKL + 2.5% LUCK + 7.5% range',
			entries: rank(
				candidates,
				physicalMetrics,
				{ potential: 0.65, baseAttack: 0.15, speed: 0.05, skill: 0.05, luck: 0.025, range: 0.075 },
				(candidate) =>
					`ATK ${rounded(candidate.attack ?? 0)}, SPD ${rounded(candidate.speed)}, ×${runeBuildMultiplier(candidate)} build`,
				(candidate) => candidate.attack !== null
			)
		},
		{
			id: 'mage',
			label: 'Mage',
			formula: `70% ${hasMagicDefense ? '(spell charges × affinity multiplier)' : 'spell charges'} + 5% extra rune slots + 10% SPD + 10% range + 5% (HP × DEF)`,
			entries: rank(
				candidates,
				(candidate) => ({
					bulk: candidate.hp * candidate.defense,
					spells: candidate.spellValue * (1 + candidate.bestAffinity),
					extraSlots: Math.max(0, candidate.openRuneSlots - (hasMagicRune(candidate) ? 0 : 1)),
					speed: candidate.speed,
					range: rangeValue[candidate.range]
				}),
				{
					spells: 0.7,
					extraSlots: 0.05,
					speed: 0.1,
					range: 0.1,
					bulk: 0.05
				},
				(candidate) =>
					`MGC ${rounded(candidate.magic)}, ${candidate.openRuneSlots} open rune slot${candidate.openRuneSlots === 1 ? '' : 's'}`,
				(candidate) => hasMagicRune(candidate) || candidate.openRuneSlots > 0
			)
		},
		{
			id: 'tank',
			label: 'Tank',
			formula: hasMagicDefense
				? '28% HP + 27% DEF + 20% MDEF + 12% armor class + 8% shield access + 5% open rune slots'
				: '38% HP + 37% DEF + 12% armor class + 8% shield access + 5% open rune slots',
			entries: rank(
				candidates,
				(candidate) => ({
					hp: candidate.hp,
					defense: candidate.defense,
					magicDefense: candidate.magicDefense ?? candidate.defense,
					armor: candidate.armorRank,
					shield: Number(candidate.shield),
					slots: candidate.openRuneSlots
				}),
				hasMagicDefense
					? { hp: 0.28, defense: 0.27, magicDefense: 0.2, armor: 0.12, shield: 0.08, slots: 0.05 }
					: { hp: 0.38, defense: 0.37, magicDefense: 0, armor: 0.12, shield: 0.08, slots: 0.05 },
				(candidate) =>
					`HP ${rounded(candidate.hp)}, DEF ${rounded(candidate.defense)}${candidate.shield ? ', Shield' : ''}`
			)
		},
		{
			id: 'speedster',
			label: 'Speedster',
			formula: '55% SPD + 20% (ATK × fixed attack rune multiplier) + 10% SKL + 10% range + 5% (HP × DEF)',
			entries: rank(
				candidates,
				(candidate) => ({
					speed: candidate.speed,
					attack: (candidate.attack ?? 0) * fixedPhysicalMultiplier(candidate),
					skill: candidate.skill,
					bulk: candidate.hp * candidate.defense,
					range: rangeValue[candidate.range]
				}),
				{ speed: 0.55, attack: 0.2, skill: 0.1, range: 0.1, bulk: 0.05 },
				(candidate) =>
					`SPD ${rounded(candidate.speed)}, adjusted ATK ${rounded((candidate.attack ?? 0) * fixedPhysicalMultiplier(candidate))}, ${candidate.range}-range`,
				(candidate) => candidate.attack !== null
			)
		}
	];
}

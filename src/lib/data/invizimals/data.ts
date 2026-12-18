import data from './stats.json';

export const statLabels = {
	life: 'Life',
	stamina: 'Stamina',
	stamina_recovery: 'Stamina Recovery',
	attack: 'Attack',
	armor: 'Armor'
} as const;

export type Stat = keyof typeof statLabels;
export const statKeys = Object.keys(statLabels) as Stat[];

type Attack = {
	id: number;
	type: string;
	staminaCost: number;
	basePower: number;
};

export type Invizimal = {
	id: string;
	name: string;
	species: string;
	familyNameId: number;
	internalPublicName: string;
	element: string;
	form: string;
	canBeMutant: boolean;
	baseStats: Record<Stat, number>;
	upgradeGainPerPoint: Record<Stat, number>;
	mutantBaseStaminaRecovery: number | null;
	mutantStaminaRecoveryGainPerPoint: number | null;
	attacks: Attack[];
	signature: Pick<Attack, 'type' | 'basePower'>;
	blockedSkills: string[];
};

export type InvizimalSpecies = {
	id: number;
	name: string;
	primaryForm: Invizimal;
	forms: Invizimal[];
};

const speciesById = new Map<number, InvizimalSpecies>();
for (const form of data.forms) {
	const id = form.familyNameId;
	const group = speciesById.get(id);
	if (group) {
		group.forms.push(form);
	} else {
		speciesById.set(id, { id, name: form.species, primaryForm: form, forms: [form] });
	}
}

export const species = [...speciesById.values()];

export function portraitUrl(form: Invizimal) {
	return `/invizimals/portraits/${form.id}.png`;
}

export function titleCase(value: string) {
	return value.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

export function getStats(form: Invizimal, mutant: boolean) {
	return mutant && form.mutantBaseStaminaRecovery !== null
		? { ...form.baseStats, stamina_recovery: form.mutantBaseStaminaRecovery }
		: form.baseStats;
}

export function getUpgradeGains(form: Invizimal, mutant: boolean) {
	return mutant && form.mutantStaminaRecoveryGainPerPoint !== null
		? { ...form.upgradeGainPerPoint, stamina_recovery: form.mutantStaminaRecoveryGainPerPoint }
		: form.upgradeGainPerPoint;
}

export function displayStat(stat: Stat, value: number) {
	return stat === 'attack' ? Number((value * 10).toFixed(2)) : value;
}

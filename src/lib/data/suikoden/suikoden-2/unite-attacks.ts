import data from './unite-attacks.json';

export type Suikoden2UniteAttack = {
	id: string;
	name: string;
	memberIds: number[];
	members: string;
	target: string;
	damage: string;
	effect: string;
};

export const suikoden2UniteAttacks = data as Suikoden2UniteAttack[];

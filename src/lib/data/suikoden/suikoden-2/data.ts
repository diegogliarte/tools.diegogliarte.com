import { createJsonLoader } from '#lib/data/json-loader.ts';
import charactersUrl from './characters.json?url';

export const statKeys = ['hp', 'power', 'skill', 'defense', 'magic', 'magicDefense', 'speed', 'luck'] as const;
export type Suikoden2StatKey = (typeof statKeys)[number];
export type StatRange = { min: number; max: number };
export type Suikoden2Affinity = 'fire' | 'water' | 'wind' | 'earth' | 'lightning' | 'resurrection' | 'dark' | 'bright';
export type Suikoden2Character = {
	id: string;
	gameId: number;
	name: string;
	portrait: string;
	ranks: Record<Suikoden2StatKey, number>;
	runeSlots: { head: number; right: number; left: number };
	fixedRuneSlots: number;
	affinities: Record<Suikoden2Affinity, number>;
	levels: Record<string, Record<Suikoden2StatKey, StatRange>>;
};
export type Suikoden2StatsData = {
	game: string;
	levels: number[];
	characters: Suikoden2Character[];
};

export const loadSuikoden2Stats = createJsonLoader<Suikoden2StatsData>(charactersUrl);

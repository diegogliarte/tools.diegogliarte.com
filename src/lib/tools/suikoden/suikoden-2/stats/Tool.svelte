<script lang="ts">
	import { onMount } from 'svelte';
	import DataTable, { type Column } from '#lib/components/ui/data-table.svelte';
	import CheckboxInput from '#lib/components/ui/checkbox-input.svelte';
	import NumberInput from '#lib/components/ui/number-input.svelte';
	import Button from '#lib/components/ui/button.svelte';
	import CharacterCell from './components/character-cell.svelte';
	import AffinityCell from '../../components/affinity-cell.svelte';
	import RuneSlotsCell from '../../components/rune-slots-cell.svelte';
	import TierRankings from '../../components/tier-rankings.svelte';
	import SpellChargesCell from '../../components/spell-charges-cell.svelte';
	import { suikoden2SpellCharges } from '../../spell-charges';
	import { computeRoleRankings, type RankingCandidate } from '../../rankings';
	import recruitmentData from '#lib/data/suikoden/suikoden-2/recruitment.json';
	import {
		loadSuikoden2Stats,
		statKeys,
		type StatRange,
		type Suikoden2Character,
		type Suikoden2StatKey,
		type Suikoden2StatsData
	} from '#lib/data/suikoden/suikoden-2/data.ts';

	const labels: Record<Suikoden2StatKey, string> = {
		hp: 'HP',
		power: 'PWR',
		skill: 'SKL',
		defense: 'DEF',
		magic: 'MGC',
		magicDefense: 'MDEF',
		speed: 'SPD',
		luck: 'LUCK'
	};
	const statGrowth = [
		[0, 0, 0],
		[1, 0, 0],
		[1, 1, 0],
		[2, 1, 0],
		[2, 1, 0],
		[2, 1, 0],
		[3, 2, 0],
		[3, 2, 0],
		[4, 2, 0],
		[5, 1, 0],
		[6, 1, 0],
		[2, 1, 1],
		[2, 2, 1]
	];
	const hpGrowth = [
		[3, 5, 3],
		[4, 6, 3],
		[5, 7, 4],
		[7, 7, 4],
		[7, 8, 4],
		[8, 10, 4],
		[10, 10, 4],
		[11, 11, 4],
		[13, 12, 4],
		[18, 7, 3],
		[7, 3, 16],
		[22, 8, 2]
	];
	let data = $state<Suikoden2StatsData | null>(null);
	let level = $state(60);
	let weaponLevel = $state(16);
	let showMinMax = $state(false);
	let displayMode = $state<'stats' | 'tiers'>('stats');
	const recruitedGameIds = new Set(recruitmentData.map((entry) => entry.gameId));
	const armorRanks = { none: 0, robe: 0.55, vest: 0.7, light: 0.85, heavy: 1 };
	const affinityModifiers: Record<number, number> = { 1: 0.4, 2: 0.2, 3: 0, 4: -0.2, 5: 0.2 };
	onMount(async () => {
		data = await loadSuikoden2Stats();
	});
	const format = (value: StatRange) => {
		if (!showMinMax) return String((value.min + value.max) / 2);
		return value.min === value.max ? String(value.min) : `${value.min}–${value.max}`;
	};
	const average = (value: StatRange) => (value.min + value.max) / 2;
	const numericValue = (value: StatRange) => (showMinMax ? value.max : average(value));
	function projectedStat(character: Suikoden2Character, stat: Suikoden2StatKey): StatRange {
		const hp = stat === 'hp';
		const rank = character.ranks[stat];
		const growth = (hp ? hpGrowth : statGrowth)[rank];
		const boundary = !hp && (rank === 9 || rank === 10) ? 14 : 19;
		const gains = [
			Math.min(level - 1, boundary - 1),
			Math.max(0, Math.min(level, 59) - boundary),
			Math.max(0, level - 59)
		];
		const min =
			character.levels['1'][stat].min + growth.reduce((total, value, index) => total + value * gains[index], 0);
		return { min, max: min + (level - 1) * (hp ? 2 : 1) };
	}
	type Row = Suikoden2Character &
		Record<Suikoden2StatKey, StatRange> & { weaponAttackValue: number | null; spells?: never };
	const rows = $derived.by<Row[]>(() =>
		(data?.characters ?? []).map((character) => ({
			...character,
			...(Object.fromEntries(statKeys.map((stat) => [stat, projectedStat(character, stat)])) as Record<
				Suikoden2StatKey,
				StatRange
			>),
			weaponAttackValue: character.weaponAttack?.[weaponLevel - 1] ?? null
		}))
	);
	const tierCandidates = $derived.by<RankingCandidate[]>(() =>
		rows
			.filter((character) => recruitedGameIds.has(character.gameId))
			.map((character) => {
				const spells = suikoden2SpellCharges(average(character.magic));
				const unlockedSlots = Object.values(character.runeSlots).filter((unlock) => unlock <= Number(level)).length;
				const offensiveAffinities = ['fire', 'water', 'wind', 'earth', 'lightning', 'dark', 'bright'] as const;
				const affinities = offensiveAffinities
					.map((affinity) => affinityModifiers[character.affinities[affinity]])
					.filter((modifier) => modifier !== undefined);
				return {
					id: character.id,
					name: character.name,
					portrait: character.portrait,
					game: 2,
					attack: character.weaponAttackValue === null ? null : average(character.power) + character.weaponAttackValue,
					hp: average(character.hp),
					defense: average(character.defense),
					magicDefense: average(character.magicDefense),
					speed: average(character.speed),
					skill: average(character.skill),
					magic: average(character.magic),
					luck: average(character.luck),
					range: character.weaponRange,
					spellValue: spells[0] + spells[1] * 2 + spells[2] * 4 + spells[3] * 8,
					openRuneSlots: Math.max(0, unlockedSlots - character.fixedRunes.length),
					fixedRunes: character.fixedRunes.map((rune) => rune.name),
					bestAffinity: affinities.length ? Math.max(...affinities) : 0,
					armorRank: armorRanks[character.equipment.armor],
					shield: character.equipment.shield
				};
			})
	);
	const rankings = $derived(computeRoleRankings(tierCandidates));
	const statColumns = statKeys.map((stat): Column<Row> => ({
		key: stat,
		label: labels[stat],
		value: (row) => format(row[stat]),
		sortValue: (row) => numericValue(row[stat])
	}));
	const spellColumn: Column<Row> = {
		key: 'spells',
		label: 'Spells',
		width: '125px',
		sortValue: (row) => suikoden2SpellCharges(numericValue(row.magic))[3],
		renderComponent: (row) => ({
			component: SpellChargesCell,
			props: { magic: row.magic, game: 2 as const, display: showMinMax ? 'range' : 'average' }
		})
	};
	const columns: Column<Row>[] = [
		{
			key: 'name',
			label: 'Character',
			width: '220px',
			class: 'min-w-[220px]',
			searchValue: (row) => row.name,
			renderComponent: (row) => ({ component: CharacterCell, props: { character: row } })
		},
		{
			key: 'runeSlots',
			label: 'Runes',
			width: '70px',
			class: 'whitespace-nowrap',
			sortValue: (row) => Object.values(row.runeSlots).filter((unlock) => unlock <= Number(level)).length,
			renderComponent: (row) => ({
				component: RuneSlotsCell,
				props: { slots: row.runeSlots, level: Number(level), fixed: row.fixedRunes.length }
			})
		},
		{
			key: 'weaponRange',
			label: 'Range',
			value: (row) => row.weaponRange,
			sortValue: (row) => ({ S: 1, M: 2, L: 3 })[row.weaponRange]
		},
		{
			key: 'weaponAttackValue',
			label: 'ATK',
			value: (row) => row.weaponAttackValue ?? '—',
			sortValue: (row) => row.weaponAttackValue ?? -1
		},
		{
			key: 'affinities',
			label: 'Affinities',
			width: '190px',
			renderComponent: (row) => ({ component: AffinityCell, props: { values: row.affinities } })
		},
		...statColumns,
		spellColumn
	];
</script>

<div class="mb-4 flex gap-2">
	<Button active={displayMode === 'stats'} onClick={() => (displayMode = 'stats')}>Stats</Button>
	<Button active={displayMode === 'tiers'} onClick={() => (displayMode = 'tiers')}>Tiers</Button>
</div>

<div class="mb-4 flex flex-wrap items-end gap-3">
	<div class="w-36">
		<NumberInput label="Level" bind:value={level} min={1} max={99} />
	</div>
	<div class="w-36">
		<NumberInput label="Weapon level" bind:value={weaponLevel} min={1} max={16} />
	</div>
	{#if displayMode === 'stats'}
		<CheckboxInput label="Show min/max" bind:checked={showMinMax} />
	{/if}
</div>

{#if data}
	{#if displayMode === 'stats'}
		<DataTable {columns} {rows} rowKey={(row) => row.id} />
	{:else}
		<TierRankings {rankings} />
	{/if}
{:else}
	<p class="text-center opacity-60">Loading character stats…</p>
{/if}

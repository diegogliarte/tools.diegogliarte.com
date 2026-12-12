<script lang="ts">
	import { onMount } from 'svelte';
	import DataTable, { type Column } from '#lib/components/ui/data-table.svelte';
	import CheckboxInput from '#lib/components/ui/checkbox-input.svelte';
	import NumberInput from '#lib/components/ui/number-input.svelte';
	import CharacterCell from './components/character-cell.svelte';
	import RuneCell from './components/rune-cell.svelte';
	import SpellChargesCell from '../../components/spell-charges-cell.svelte';
	import { suikoden1SpellCharges } from '../../spell-charges';
	import {
		loadSuikoden1Stats,
		statKeys,
		type GrowthProfile,
		type StatRange,
		type SuikodenCharacter,
		type SuikodenStatKey,
		type SuikodenStatsData
	} from '#lib/data/suikoden/suikoden-1/data.ts';

	const labels: Record<SuikodenStatKey, string> = {
		hp: 'HP',
		power: 'PWR',
		skill: 'SKL',
		defense: 'DEF',
		speed: 'SPD',
		magic: 'MGC',
		luck: 'LUCK'
	};
	let data = $state<SuikodenStatsData | null>(null);
	let level = $state(60);
	let weaponLevel = $state(16);
	let showMinMax = $state(false);

	onMount(async () => {
		data = await loadSuikoden1Stats();
	});

	function growthType(character: SuikodenCharacter, stat: SuikodenStatKey) {
		return stat === 'hp' ? character.hpGrowthType : character.growthTypes[stat];
	}

	function projectedStat(character: SuikodenCharacter, stat: SuikodenStatKey): StatRange {
		const profiles = stat === 'hp' ? data?.profiles.hp : data?.profiles.stats;
		const profile: GrowthProfile | undefined = profiles?.[growthType(character, stat)];
		let min = character.base[stat];
		let max = character.base[stat];

		for (let reachedLevel = character.baseLevel + 1; reachedLevel <= level; reachedLevel += 1) {
			const gain = profile?.bands.find(
				(band) => reachedLevel >= band.levels.min && reachedLevel <= band.levels.max
			)?.gain;
			if (!gain) continue;
			min += gain.min;
			max += gain.max;
		}

		return {
			min: stat === 'hp' ? min : Math.min(min, 255),
			max: stat === 'hp' ? max : Math.min(max, 255)
		};
	}

	function formatValue(value: StatRange) {
		if (!showMinMax) return String((value.min + value.max) / 2);
		return value.min === value.max ? String(value.min) : `${value.min}–${value.max}`;
	}
	const numericValue = (value: StatRange) => (showMinMax ? value.max : (value.min + value.max) / 2);

	type CharacterRow = SuikodenCharacter & {
		weaponRange: 'S' | 'M' | 'L';
		weaponAttack: number;
		spells?: never;
	} & Record<SuikodenStatKey, StatRange>;

	type StatRow = SuikodenCharacter & Record<SuikodenStatKey, StatRange>;

	const statRows = $derived.by<StatRow[]>(() =>
		(data?.characters ?? []).map((character) => {
			const values = Object.fromEntries(statKeys.map((stat) => [stat, projectedStat(character, stat)])) as Record<
				SuikodenStatKey,
				StatRange
			>;
			return { ...character, ...values };
		})
	);

	const rows = $derived.by<CharacterRow[]>(() => {
		return statRows.map((character) => {
			return {
				...character,
				weaponRange: character.weapon.range,
				weaponAttack: character.weapon.attack[weaponLevel - 1]
			};
		});
	});

	const statColumns = statKeys.map((stat): Column<CharacterRow> => ({
		key: stat,
		label: labels[stat],
		value: (row) => formatValue(row[stat]),
		sortValue: (row) => numericValue(row[stat])
	}));
	const spellColumn: Column<CharacterRow> = {
		key: 'spells',
		label: 'Spells',
		width: '125px',
		sortValue: (row) => suikoden1SpellCharges(numericValue(row.magic))[3],
		renderComponent: (row) => ({
			component: SpellChargesCell,
			props: { magic: row.magic, game: 1 as const, display: showMinMax ? 'range' : 'average' }
		})
	};

	const columns: Column<CharacterRow>[] = [
		{
			key: 'name',
			label: 'Character',
			width: '220px',
			searchValue: (row) => row.name,
			renderComponent: (row) => ({
				component: CharacterCell,
				props: { character: row }
			})
		},
		{
			key: 'rune',
			label: 'Rune',
			width: '300px',
			searchValue: (row) =>
				row.rune ? `${row.rune.name} ${row.rune.description} ${row.rune.removable ? 'removable' : 'fixed'}` : '',
			renderComponent: (row) => ({
				component: RuneCell,
				props: { rune: row.rune }
			})
		},
		{
			key: 'weaponRange',
			label: 'Range',
			value: (row) => row.weaponRange,
			sortValue: (row) => ({ S: 1, M: 2, L: 3 })[row.weaponRange]
		},
		{
			key: 'weaponAttack',
			label: 'ATK',
			value: (row) => row.weaponAttack,
			sortValue: (row) => row.weaponAttack
		},
		...statColumns,
		spellColumn
	];
</script>

<div class="mb-4 flex flex-wrap items-end gap-3">
	<div class="w-36">
		<NumberInput label="Level" bind:value={level} min={1} max={99} />
	</div>
	<div class="w-36">
		<NumberInput label="Weapon level" bind:value={weaponLevel} min={1} max={16} />
	</div>
	<CheckboxInput label="Show min/max" bind:checked={showMinMax} />
</div>

{#if data}
	<DataTable {columns} {rows} rowKey={(row) => row.id} />
{:else}
	<p class="text-center opacity-60">Loading character stats…</p>
{/if}

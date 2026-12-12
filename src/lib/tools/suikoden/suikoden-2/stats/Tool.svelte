<script lang="ts">
	import { onMount } from 'svelte';
	import DataTable, { type Column } from '#lib/components/ui/data-table.svelte';
	import CheckboxInput from '#lib/components/ui/checkbox-input.svelte';
	import SelectInput from '#lib/components/ui/select-input.svelte';
	import CharacterCell from './components/character-cell.svelte';
	import AffinityCell from '../../components/affinity-cell.svelte';
	import RuneSlotsCell from '../../components/rune-slots-cell.svelte';
	import SpellChargesCell from '../../components/spell-charges-cell.svelte';
	import { suikoden2SpellCharges } from '../../spell-charges';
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
	let data = $state<Suikoden2StatsData | null>(null);
	let level = $state('60');
	let showMinMax = $state(false);
	onMount(async () => {
		data = await loadSuikoden2Stats();
	});
	const format = (value: StatRange) => {
		if (!showMinMax) return String((value.min + value.max) / 2);
		return value.min === value.max ? String(value.min) : `${value.min}–${value.max}`;
	};
	const numericValue = (value: StatRange) => (showMinMax ? value.max : (value.min + value.max) / 2);
	type Row = Suikoden2Character & Record<Suikoden2StatKey, StatRange> & { spells?: never };
	const rows = $derived.by<Row[]>(() =>
		(data?.characters ?? []).map((character) => ({
			...character,
			...character.levels[level]
		}))
	);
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
				props: { slots: row.runeSlots, level: Number(level), fixed: row.fixedRuneSlots }
			})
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

<div class="mb-4 flex flex-wrap items-end gap-3">
	<div class="w-36">
		<SelectInput
			label="Level"
			bind:value={level}
			options={(data?.levels ?? [1, 50, 60, 99]).map((value) => ({ value: String(value), label: String(value) }))}
		/>
	</div>
	<CheckboxInput label="Show min/max" bind:checked={showMinMax} />
</div>

{#if data}
	<DataTable {columns} {rows} rowKey={(row) => row.id} />
{:else}
	<p class="text-center opacity-60">Loading character stats…</p>
{/if}

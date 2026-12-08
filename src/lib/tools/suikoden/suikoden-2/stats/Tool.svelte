<script lang="ts">
	import { onMount } from 'svelte';
	import DataTable, { type Column } from '#lib/components/ui/data-table.svelte';
	import SelectInput from '#lib/components/ui/select-input.svelte';
	import CharacterCell from './components/character-cell.svelte';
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
	onMount(async () => {
		data = await loadSuikoden2Stats();
	});
	const format = (value: StatRange) => (value.min === value.max ? String(value.min) : `${value.min}–${value.max}`);
	type Row = Suikoden2Character & Record<Suikoden2StatKey, StatRange>;
	const rows = $derived.by<Row[]>(() =>
		(data?.characters ?? []).map((character) => ({
			...character,
			...character.levels[level]
		}))
	);
	const columns: Column<Row>[] = [
		{
			key: 'name',
			label: 'Character',
			width: '220px',
			searchValue: (row) => row.name,
			renderComponent: (row) => ({ component: CharacterCell, props: { character: row } })
		},
		...statKeys.map((stat): Column<Row> => ({
			key: stat,
			label: labels[stat],
			value: (row) => format(row[stat]),
			sortValue: (row) => row[stat].max
		}))
	];
</script>

<div class="mb-4 w-36">
	<SelectInput
		label="Level"
		bind:value={level}
		options={(data?.levels ?? [1, 50, 60, 99]).map((value) => ({ value: String(value), label: String(value) }))}
	/>
</div>

{#if data}
	<DataTable {columns} {rows} rowKey={(row) => row.id} />
{:else}
	<p class="text-center opacity-60">Loading character stats…</p>
{/if}

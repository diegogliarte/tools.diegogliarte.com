<script lang="ts">
	import DataTable, { type Column } from '#lib/components/ui/data-table.svelte';
	import FilterBar from '#lib/components/ui/filter-bar.svelte';
	import CheckboxChipGroup from '#lib/components/ui/checkbox-chip-group.svelte';
	import CheckboxInput from '#lib/components/ui/checkbox-input.svelte';
	import {
		displayStat,
		getStats,
		species,
		statKeys,
		statLabels,
		titleCase,
		type InvizimalSpecies,
		type Stat
	} from '#lib/data/invizimals/data.ts';
	import NameCell from './name-cell.svelte';

	type Row = InvizimalSpecies & Record<Stat, number> & { element: string; mutant: boolean };

	let elements = $state<Record<string, boolean>>({});
	let mutant = $state(false);

	const elementOptions = [...new Set(species.map(({ primaryForm }) => primaryForm.element))].sort().map((value) => ({
		value,
		label: titleCase(value)
	}));
	const rows = $derived.by<Row[]>(() => {
		const filterElements = Object.values(elements).some(Boolean);
		return species
			.filter(
				({ primaryForm }) => (!filterElements || elements[primaryForm.element]) && (!mutant || primaryForm.canBeMutant)
			)
			.map((group) => ({
				...group,
				element: group.primaryForm.element,
				...getStats(group.primaryForm, mutant),
				mutant
			}));
	});

	const columns: Column<Row>[] = [
		{
			key: 'name',
			label: 'InviZimal',
			width: '28%',
			searchValue: (row) => row.forms.map((form) => `${form.name} ${form.internalPublicName} ${form.id}`).join(' '),
			renderComponent: (row) => ({ component: NameCell, props: { species: row, mutant: row.mutant } })
		},
		{ key: 'element', label: 'Element', value: (row) => titleCase(row.element) },
		...statKeys.map((stat): Column<Row> => ({
			key: stat,
			label: statLabels[stat],
			class: 'tabular-nums',
			value: (row) => displayStat(stat, row[stat])
		}))
	];
</script>

<FilterBar class="mb-4">
	<CheckboxChipGroup label="Element" options={elementOptions} bind:checked={elements} showActions={false} />
	<div class="self-end pb-1">
		<CheckboxInput label="Mutant" bind:checked={mutant} persist={false} />
	</div>
</FilterBar>

<div class="overflow-x-auto">
	<DataTable {columns} {rows} rowKey={(row) => row.id} />
</div>

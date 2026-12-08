<script lang="ts">
	import CheckboxChipGroup from '#lib/components/ui/checkbox-chip-group.svelte';
	import DataTable, { type Column } from '#lib/components/ui/data-table.svelte';
	import FilterBar from '#lib/components/ui/filter-bar.svelte';
	import { createLocalStorageState } from '#lib/states/local-storage.svelte.ts';
	import recruitmentData from '#lib/data/suikoden/suikoden-2/recruitment.json';
	import CharacterCell from './components/character-cell.svelte';

	type Entry = { id: string; gameId: number; name: string; star: string; how: string; missable: boolean };
	type Row = Entry & { status: 'Remaining' | 'Recruited'; portrait: string };
	const entries = recruitmentData as Entry[];
	const progress = createLocalStorageState({ recruited: {} as Record<string, boolean> });
	let statusFilter = $state<Record<string, boolean>>({});
	let optionFilter = $state<Record<string, boolean>>({});
	const recruited = (id: string) => !!progress.recruited[id];
	const rows = $derived.by<Row[]>(() =>
		entries.map((entry) => ({
			...entry,
			status: recruited(entry.id) ? 'Recruited' : 'Remaining',
			portrait: `/suikoden/suikoden-2/portraits/${String(entry.gameId).padStart(3, '0')}.png`
		}))
	);
	const recruitedCount = $derived(rows.filter((row) => row.status === 'Recruited').length);
	const filteredRows = $derived(
		rows.filter((row) => {
			const selected = Object.keys(statusFilter).filter((key) => statusFilter[key]);
			return (!selected.length || selected.includes(row.status)) && (!optionFilter.missable || row.missable);
		})
	);
	const columns: Column<Row>[] = [
		{
			key: 'name',
			label: 'Character',
			width: '18%',
			searchValue: (row) => `${row.name} ${row.star} ${row.how}`,
			renderComponent: (row) => ({
				component: CharacterCell,
				props: { name: row.name, portrait: row.portrait, checked: recruited(row.id), missable: row.missable }
			})
		},
		{ key: 'status', label: 'Status', width: '10%' },
		{ key: 'star', label: 'Star', width: '12%' },
		{ key: 'how', label: 'Recruitment', width: '60%' }
	];
	function toggle(row: Row) {
		progress.recruited = { ...progress.recruited, [row.id]: !recruited(row.id) };
	}
</script>

<div class="flex flex-col gap-4">
	<div class="text-sm"><span class="opacity-60">Recruited</span> {recruitedCount}/{entries.length}</div>
	<FilterBar>
		<CheckboxChipGroup label="Status" options={['Remaining', 'Recruited']} bind:checked={statusFilter} />
		<CheckboxChipGroup
			label="Options"
			options={[{ value: 'missable', label: 'Missable only' }]}
			bind:checked={optionFilter}
			showActions={false}
		/>
	</FilterBar>
	<DataTable {columns} rows={filteredRows} onRowClick={toggle} rowKey={(row) => row.id} resetPageOnRowsChange={false} />
</div>

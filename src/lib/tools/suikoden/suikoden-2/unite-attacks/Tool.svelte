<script lang="ts">
	import { onMount } from 'svelte';
	import DataTable, { type Column } from '#lib/components/ui/data-table.svelte';
	import { loadSuikoden2Stats, type Suikoden2Character } from '#lib/data/suikoden/suikoden-2/data.ts';
	import { suikoden2UniteAttacks, type Suikoden2UniteAttack } from '#lib/data/suikoden/suikoden-2/unite-attacks.ts';
	import MembersCell from './components/members-cell.svelte';

	type Row = Suikoden2UniteAttack & { memberCharacters: Suikoden2Character[] };
	let characters = $state<Suikoden2Character[]>([]);
	onMount(async () => {
		characters = (await loadSuikoden2Stats()).characters;
	});
	const rows = $derived.by<Row[]>(() => {
		const byId = new Map(characters.map((character) => [character.gameId, character]));
		return suikoden2UniteAttacks.map((attack) => ({
			...attack,
			memberCharacters: attack.memberIds
				.map((id) => byId.get(id))
				.filter((value): value is Suikoden2Character => !!value)
		}));
	});
	const columns: Column<Row>[] = [
		{ key: 'name', label: 'Unite Attack', width: '210px' },
		{
			key: 'members',
			label: 'Characters',
			width: '420px',
			searchValue: (row) => row.members,
			renderComponent: (row) => ({ component: MembersCell, props: { members: row.memberCharacters } })
		},
		{ key: 'target', label: 'Target' },
		{ key: 'damage', label: 'Damage' },
		{ key: 'effect', label: 'Effect', width: '360px' }
	];
</script>

{#if characters.length}
	<DataTable {columns} {rows} rowKey={(row) => row.id} />
{:else}
	<p class="text-center opacity-60">Loading Unite Attacks…</p>
{/if}

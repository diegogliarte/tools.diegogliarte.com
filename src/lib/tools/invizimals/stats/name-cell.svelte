<script lang="ts">
	import Cell from '#lib/components/ui/cell.svelte';
	import { openModal } from '#lib/states/modal.svelte.ts';
	import { portraitUrl, titleCase, type InvizimalSpecies } from '#lib/data/invizimals/data.ts';
	import FormDetails from './form-details.svelte';

	let { species, mutant }: { species: InvizimalSpecies; mutant: boolean } = $props();
</script>

<Cell image={portraitUrl(species.primaryForm)} onClick={() => openModal(FormDetails, { species, mutant })}>
	<span class="font-medium">{titleCase(species.name)}</span>
</Cell>

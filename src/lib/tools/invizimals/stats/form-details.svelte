<script lang="ts">
	import Modal from '#lib/components/ui/modal.svelte';
	import {
		displayStat,
		getStats,
		getUpgradeGains,
		portraitUrl,
		statKeys,
		statLabels,
		titleCase,
		type InvizimalSpecies
	} from '#lib/data/invizimals/data.ts';

	let { species, mutant }: { species: InvizimalSpecies; mutant: boolean } = $props();
	let selectedFormId = $state<string | null>(null);

	const stats = $derived(getStats(species.primaryForm, mutant));
	const gains = $derived(getUpgradeGains(species.primaryForm, mutant));
	const form = $derived(species.forms.find(({ id }) => id === selectedFormId) ?? species.primaryForm);

	const attackNames = ['Strong', 'Fast', 'Basic 1', 'Basic 2'];
</script>

<Modal title={`${titleCase(species.name)}${mutant ? ' (Mutant)' : ''}`}>
	<table class="mb-5 w-full border-collapse text-sm tabular-nums">
		<thead>
			<tr class="border-b border-text/50 text-left">
				<th class="p-1">Stat</th>
				<th class="p-1">Base</th>
				<th class="p-1">Per upgrade</th>
			</tr>
		</thead>
		<tbody>
			{#each statKeys as stat (stat)}
				<tr class="border-b border-text/25">
					<th scope="row" class="p-1 text-left font-medium">{statLabels[stat]}</th>
					<td class="p-1">{displayStat(stat, stats[stat])}</td>
					<td class="p-1">+{displayStat(stat, gains[stat])}</td>
				</tr>
			{/each}
		</tbody>
	</table>

	<h3 class="mb-2 font-medium">Attacks</h3>
	{#if species.forms.length > 1}
		<div class="mb-3 flex flex-wrap gap-2" role="group" aria-label="Form">
			{#each species.forms as option (option.id)}
				<button
					type="button"
					aria-pressed={option.id === form.id}
					class="flex cursor-pointer items-center gap-1 border px-2 py-1 text-sm hover:border-accent
						{option.id === form.id ? 'border-accent bg-accent-dark text-accent' : 'border-text/30'}"
					onclick={() => (selectedFormId = option.id)}
				>
					<img src={portraitUrl(option)} alt="" class="size-8" />
					{titleCase(option.form)}
				</button>
			{/each}
		</div>
	{/if}
	<table class="w-full border-collapse text-sm tabular-nums">
		<thead>
			<tr class="border-b border-text/50 text-left">
				<th class="p-1">Attack</th>
				<th class="p-1">Type</th>
				<th class="p-1">Base power</th>
				<th class="p-1">Stamina cost</th>
			</tr>
		</thead>
		<tbody>
			{#each form.attacks as attack (attack.id)}
				<tr class="border-b border-text/25">
					<th scope="row" class="p-1 text-left font-medium">{attackNames[attack.id]}</th>
					<td class="p-1">{titleCase(attack.type)}</td>
					<td class="p-1">{attack.basePower}</td>
					<td class="p-1">{attack.staminaCost}</td>
				</tr>
			{/each}
			<tr class="border-b border-text/25">
				<th scope="row" class="p-1 text-left font-medium">Signature</th>
				<td class="p-1">{titleCase(form.signature.type)}</td>
				<td class="p-1">{form.signature.basePower}</td>
				<td class="p-1">—</td>
			</tr>
		</tbody>
	</table>

	{#if form.blockedSkills.length}
		<p class="mt-4 text-sm">Unavailable vectors · {form.blockedSkills.join(', ')}</p>
	{/if}
</Modal>

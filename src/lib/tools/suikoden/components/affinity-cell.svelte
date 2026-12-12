<script lang="ts">
	import AffinityIcon from './affinity-icon.svelte';

	const affinities = [
		['fire', 'Fire'],
		['water', 'Water'],
		['wind', 'Wind'],
		['earth', 'Earth'],
		['lightning', 'Lightning'],
		['resurrection', 'Resurrection'],
		['dark', 'Dark'],
		['bright', 'Bright']
	] as const;
	const modifiers: Record<number, string> = { 0: '—', 1: '+40%', 2: '+20%', 3: '0%', 4: '−20%', 5: '+20% ⚠' };
	let { values }: { values: Record<(typeof affinities)[number][0], number> } = $props();
	const visible = $derived(affinities.filter(([key]) => values[key] !== 0 && values[key] !== 3));
</script>

{#if visible.length}
	<div class="flex flex-wrap gap-x-2 gap-y-1 text-xs whitespace-nowrap">
		{#each visible as [key, name] (key)}
			<span
				class="flex items-center gap-0.5"
				title={`${name}: ${modifiers[values[key]]}${values[key] === 5 ? ' (may backfire)' : ''}`}
			>
				<AffinityIcon affinity={key} />
				{modifiers[values[key]]}
			</span>
		{/each}
	</div>
{:else}
	<span class="opacity-40">—</span>
{/if}

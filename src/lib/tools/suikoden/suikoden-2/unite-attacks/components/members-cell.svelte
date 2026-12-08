<script lang="ts">
	import type { Suikoden2Character } from '#lib/data/suikoden/suikoden-2/data.ts';
	let { members }: { members: Suikoden2Character[] } = $props();
</script>

<div class="flex flex-wrap items-center gap-1">
	{#each members as member (member.gameId)}
		<img
			src={member.portrait}
			alt={member.name}
			title={member.name}
			loading="lazy"
			class="bg-background h-12 w-auto border object-contain"
		/>
	{/each}
</div>

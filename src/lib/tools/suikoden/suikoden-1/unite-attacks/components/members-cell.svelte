<script lang="ts">
	import type { SuikodenCharacter } from '#lib/data/suikoden/suikoden-1/data.ts';

	let { members }: { members: SuikodenCharacter[] } = $props();
</script>

<div class="flex flex-wrap items-center gap-1">
	{#each members as member (member.gameId)}
		<img
			src={member.portrait}
			alt={member.name}
			loading="lazy"
			class="bg-background h-12 w-auto border object-contain"
		/>
	{/each}
</div>

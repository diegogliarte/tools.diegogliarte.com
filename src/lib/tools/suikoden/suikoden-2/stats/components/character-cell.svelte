<script lang="ts">
	import type { Suikoden2Character } from '#lib/data/suikoden/suikoden-2/data.ts';
	let { character }: { character: Suikoden2Character } = $props();
</script>

<div class="flex items-center gap-2">
	<img
		src={character.portrait}
		alt={character.name}
		loading="lazy"
		class="h-16 w-auto shrink-0 border object-contain"
	/>
	<div>{character.name}</div>
</div>

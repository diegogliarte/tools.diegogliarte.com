<script lang="ts">
	let { name, portrait, checked, missable }: { name: string; portrait: string; checked: boolean; missable: boolean } =
		$props();
</script>

<div class="flex items-center gap-2">
	<img src={portrait} alt={name} loading="lazy" class="h-16 w-auto shrink-0 border object-contain" />
	<div>
		<div class:line-through={checked} class:opacity-60={checked}>{name}</div>
		{#if missable}<div class="text-xs text-red-300">Missable</div>{/if}
	</div>
</div>

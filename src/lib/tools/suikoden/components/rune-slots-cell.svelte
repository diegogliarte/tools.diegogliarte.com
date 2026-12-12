<script lang="ts">
	let { slots, level, fixed }: { slots: { head: number; right: number; left: number }; level: number; fixed: number } =
		$props();
	const count = $derived(Object.values(slots).filter((unlock) => unlock <= level).length);
</script>

<span title={`${count} available rune slots${fixed ? `; ${fixed} fixed` : ''}`}>
	{count}{#if fixed}
		<span class="opacity-60">({fixed})</span>{/if}
</span>

<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children, class: className = '' }: { children: Snippet; class?: string } = $props();
</script>

<div class="flex flex-wrap items-start gap-x-6 gap-y-3 {className}">
	{@render children()}
</div>

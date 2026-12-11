<script lang="ts">
	interface Props {
		name: string;
		portrait: string;
		checked?: boolean;
		missable?: boolean;
	}

	let { name, portrait, checked = false, missable = false }: Props = $props();
</script>

<div class="flex items-center gap-2">
	<img
		src={portrait}
		alt=""
		loading="lazy"
		class="h-16 w-auto shrink-0 border object-contain {checked ? 'opacity-60' : ''}"
	/>
	<div>
		<div class={checked ? 'text-green-300 line-through opacity-75' : ''}>{name}</div>
		{#if missable}
			<div class="text-xs text-yellow-200">Missable</div>
		{/if}
	</div>
</div>

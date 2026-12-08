<script lang="ts">
	import type { ToolCategory } from '#lib/tools/types.ts';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { faviconUrl } from '#lib/utils/favicon.utils.ts';
	import CategoryNode from './CategoryNode.svelte';

	interface Props {
		category: ToolCategory;
		depth?: number;
	}

	let { category, depth = 0 }: Props = $props();
</script>

<div>
	<div class="flex items-center gap-1 py-1 text-xxs">
		{#if depth === 0}
			<img src={faviconUrl(category.favicon)} alt="" class="h-3 w-3 shrink-0" loading="lazy" />
		{/if}

		<span class="truncate">{category.name}</span>
	</div>

	<div class="ml-1 flex flex-col">
		<!-- tools -->
		{#each category.tools as tool (tool.href)}
			<a
				href={resolve(tool.href.slice(1) as `${string}/${string}`)}
				class="group truncate py-0.5 {page.url.pathname === tool.href ? 'text-accent' : ''}"
				title={tool.title}
				aria-current={page.url.pathname === tool.href ? 'page' : undefined}
			>
				<span class="group-hover:text-accent">|</span>
				{tool.title}
			</a>
		{/each}
	</div>

	<div class="ml-4 flex flex-col">
		<!-- subgroups -->
		{#each category.subgroups as subgroup (subgroup.name)}
			<CategoryNode category={subgroup} depth={depth + 1} />
		{/each}
	</div>
</div>

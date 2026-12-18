<script lang="ts">
	import { tooltipAction } from '#lib/actions/tooltip.ts';
	import type { RoleRanking } from '../rankings';

	let { rankings }: { rankings: RoleRanking[] } = $props();
</script>

<div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
	{#each rankings as ranking (ranking.id)}
		<section class="border p-3">
			<h2 class="text-lg">{ranking.label}</h2>
			<p class="mb-2 text-sm">{ranking.formula}</p>
			<ol>
				{#each ranking.entries as character, index (character.id)}
					<li class="flex items-center gap-2 py-2">
						<span class="w-7 shrink-0 text-right text-xs tabular-nums opacity-60">#{index + 1}</span>
						<img
							src={character.portrait}
							alt=""
							loading="lazy"
							class="h-12 w-auto shrink-0 border object-contain"
							use:tooltipAction={{ text: character.tooltip, position: 'top' }}
						/>
						<div class="min-w-0">
							<div>{character.name}</div>
							<div class="text-xs opacity-60">{character.summary}</div>
						</div>
					</li>
				{/each}
			</ol>
		</section>
	{/each}
</div>

<script lang="ts">
	import MdiFire from '~icons/mdi/fire';
	import MdiWater from '~icons/mdi/water';
	import MdiWeatherWindy from '~icons/mdi/weather-windy';
	import MdiTerrain from '~icons/mdi/terrain';
	import MdiLightningBolt from '~icons/mdi/lightning-bolt';
	import MdiHeartPlus from '~icons/mdi/heart-plus';
	import MdiWeatherNight from '~icons/mdi/weather-night';
	import MdiShieldSun from '~icons/mdi/shield-sun';
	import type { Suikoden2Affinity } from '#lib/data/suikoden/suikoden-2/data.ts';

	let { affinity }: { affinity: Suikoden2Affinity } = $props();
</script>

<span class="inline-flex text-base" aria-hidden="true">
	{#if affinity === 'fire'}
		<MdiFire class="text-red-500" />
	{:else if affinity === 'water'}
		<MdiWater class="text-blue-500" />
	{:else if affinity === 'wind'}
		<MdiWeatherWindy class="text-green-500" />
	{:else if affinity === 'earth'}
		<MdiTerrain class="text-amber-700" />
	{:else if affinity === 'lightning'}
		<MdiLightningBolt class="text-yellow-500" />
	{:else if affinity === 'resurrection'}
		<MdiHeartPlus class="text-lime-500" />
	{:else if affinity === 'dark'}
		<MdiWeatherNight class="text-purple-500" />
	{:else}
		<MdiShieldSun class="text-cyan-500" />
	{/if}
</span>

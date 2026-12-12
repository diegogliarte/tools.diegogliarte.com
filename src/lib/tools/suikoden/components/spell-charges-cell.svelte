<script lang="ts">
	import { formatSpellChargeRange, suikoden1SpellCharges, suikoden2SpellCharges } from '../spell-charges';

	let { magic, game, display }: { magic: { min: number; max: number }; game: 1 | 2; display: 'average' | 'range' } =
		$props();
	const charges = $derived(game === 1 ? suikoden1SpellCharges : suikoden2SpellCharges);
	const minimum = $derived(charges(magic.min));
	const maximum = $derived(charges(magic.max));
	const value = $derived(
		display === 'average'
			? charges(Math.round((magic.min + magic.max) / 2)).join(' · ')
			: formatSpellChargeRange(minimum, maximum).replaceAll(' / ', ' · ')
	);
</script>

<span class="whitespace-nowrap" title="Level 1 · Level 2 · Level 3 · Level 4">{value}</span>

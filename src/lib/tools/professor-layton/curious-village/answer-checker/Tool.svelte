<script lang="ts">
	import { onMount } from 'svelte';
	import Button from '#lib/components/ui/button.svelte';
	import TextInput from '#lib/components/ui/text-input.svelte';
	import { syncLocalStorageState } from '#lib/states/local-storage.svelte.ts';
	import {
		checkAnswer,
		getAnswerSpec,
		getPuzzle,
		puzzles,
		type Region
	} from '#lib/data/professor-layton/curious-village.ts';

	type Verdict = 'correct' | 'incorrect' | null;

	let region = $state<Region>('us');
	let selectedNumber = $state(1);
	let answer = $state('');
	let verdict = $state<Verdict>(null);
	let tapPoint = $state<{ x: number; y: number } | null>(null);
	let checked = $state<number[]>([]);

	function normalizeRegion(value: unknown): { region: Region } | null {
		if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
		const saved = (value as Record<string, unknown>).region;
		return saved === 'us' || saved === 'eu' ? { region: saved } : null;
	}

	syncLocalStorageState(
		() => ({ region }),
		(next) => {
			region = next.region;
		},
		{ region: 'us' as Region },
		{ name: 'region', normalize: normalizeRegion }
	);

	let selected = $derived(puzzles[selectedNumber - 1]);
	let display = $derived(getPuzzle(selected, region));
	let spec = $derived(getAnswerSpec(selected, region));

	onMount(() => {
		try {
			const saved = localStorage.getItem('layton-cv-answer-checker');
			if (saved) checked = JSON.parse(saved);
		} catch {
			checked = [];
		}
	});

	function resetAttempt() {
		answer = '';
		verdict = null;
		tapPoint = null;
	}

	function selectPuzzle(number: number) {
		selectedNumber = number;
		resetAttempt();
	}

	function setRegion(nextRegion: Region) {
		region = nextRegion;
		resetAttempt();
	}

	function submitAnswer() {
		if (spec.kind === 'tap') return;
		verdict = answer.trim() && checkAnswer(spec, answer) ? 'correct' : 'incorrect';
		if (verdict === 'correct') markChecked();
	}

	function choose(value: string) {
		answer = value;
		submitAnswer();
	}

	function tapImage(event: MouseEvent) {
		if (spec.kind !== 'tap') return;
		const bounds = event.currentTarget instanceof HTMLElement ? event.currentTarget.getBoundingClientRect() : null;
		if (!bounds) return;

		const x = ((event.clientX - bounds.left) / bounds.width) * 256;
		const y = ((event.clientY - bounds.top) / bounds.height) * 192;
		tapPoint = { x, y };
		verdict = Math.hypot(x - spec.x, y - spec.y) <= spec.radius ? 'correct' : 'incorrect';
		if (verdict === 'correct') markChecked();
	}

	function markChecked() {
		if (checked.includes(selectedNumber)) return;
		checked = [...checked, selectedNumber].sort((a, b) => a - b);
		localStorage.setItem('layton-cv-answer-checker', JSON.stringify(checked));
	}

	function resetProgress() {
		if (!confirm('Reset all puzzle progress?')) return;
		checked = [];
		localStorage.removeItem('layton-cv-answer-checker');
		resetAttempt();
	}
</script>

<div class="flex w-full flex-col gap-6">
	<div class="flex justify-center">
		<div class="flex flex-col items-center gap-0.5">
			<span>Version</span>
			<div class="flex">
				<Button active={region === 'us'} onClick={() => setRegion('us')}>US</Button>
				<Button active={region === 'eu'} onClick={() => setRegion('eu')}>Europe</Button>
			</div>
		</div>
	</div>

	<div>
		<div class="mb-1 flex items-center justify-between gap-4 text-sm">
			<span>Puzzle progress</span>
			<div class="flex items-center gap-3">
				<span>{checked.length} / 135</span>
				<button
					class="cursor-pointer text-accent hover:underline disabled:cursor-not-allowed disabled:opacity-50"
					onclick={resetProgress}
					disabled={checked.length === 0}
				>
					Reset
				</button>
			</div>
		</div>
		<div class="h-3 border border-text">
			<div class="h-full bg-accent transition-all" style:width={`${(checked.length / 135) * 100}%`}></div>
		</div>
	</div>

	<div class="grid grid-cols-[10rem_minmax(0,1fr)] gap-4 sm:grid-cols-[15rem_minmax(0,1fr)]">
		<nav class="flex h-[60vh] flex-col gap-1 overflow-y-auto border-r border-text pr-2" aria-label="Puzzles">
			{#each puzzles as puzzle (puzzle.number)}
				{@const details = getPuzzle(puzzle, region)}
				<div class="[&>button]:w-full">
					<Button active={selectedNumber === puzzle.number} onClick={() => selectPuzzle(puzzle.number)}>
						<span
							class="flex w-full items-center gap-2 text-left"
							title={`${String(puzzle.number).padStart(3, '0')} ${details.title}`}
						>
							<span class="shrink-0 opacity-60">{String(puzzle.number).padStart(3, '0')}</span>
							<span class="min-w-0 flex-1 truncate">{details.title}</span>
							{#if checked.includes(puzzle.number)}<span class="shrink-0">✓</span>{/if}
						</span>
					</Button>
				</div>
			{/each}
		</nav>

		<div class="flex min-w-0 flex-col items-center gap-4 text-center">
			<div class="flex flex-col items-center">
				<h3 class="text-xl font-bold">{String(selected.number).padStart(3, '0')} {display.title}</h3>
				<span class="text-sm text-accent">{display.type}</span>
				{#if selected.eu && (selected.eu.title !== selected.title || selected.eu.type)}
					<p class="mt-1 text-sm opacity-60">
						Regional puzzle — checking the {region === 'us' ? 'US' : 'European'} version.
					</p>
				{/if}
			</div>

			<p>{spec.prompt}</p>

			{#if spec.kind === 'tap'}
				<button
					class="relative block w-full max-w-lg border border-text bg-bg"
					onclick={tapImage}
					aria-label="Puzzle input screen; tap your proposed answer"
				>
					<img
						class="block h-auto w-full"
						src={`/professor-layton/curious-village/${spec.image}`}
						alt={`Puzzle ${String(selected.number).padStart(3, '0')} input screen`}
					/>
					{#if tapPoint}
						<span
							class="pointer-events-none absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 border-2 border-accent"
							style:left={`${(tapPoint.x / 256) * 100}%`}
							style:top={`${(tapPoint.y / 192) * 100}%`}
						></span>
					{/if}
				</button>
			{:else if spec.kind === 'choice'}
				<div class="flex flex-wrap justify-center gap-2">
					{#each spec.choices as choice (choice)}
						<Button onClick={() => choose(choice)}>{choice}</Button>
					{/each}
				</div>
			{:else}
				<form
					class="flex w-full max-w-lg items-end gap-2 text-left"
					onsubmit={(event) => {
						event.preventDefault();
						submitAnswer();
					}}
				>
					<TextInput bind:value={answer} label="Answer" />
					<Button>Check</Button>
				</form>
				{#if spec.kind === 'proof'}
					<p class="text-xs opacity-60">{spec.note}</p>
				{/if}
			{/if}

			{#if verdict}
				<p class="font-bold {verdict === 'correct' ? 'text-green-500' : 'text-red-500'}" role="status">
					{verdict === 'correct' ? 'Yes' : 'No'}
				</p>
			{/if}
		</div>
	</div>
</div>

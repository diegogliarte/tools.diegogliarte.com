<script lang="ts">
	import CheckboxChipGroup from '#lib/components/ui/checkbox-chip-group.svelte';
	import DataTable, { type Column } from '#lib/components/ui/data-table.svelte';
	import FilterBar from '#lib/components/ui/filter-bar.svelte';
	import { createLocalStorageState } from '#lib/states/local-storage.svelte.ts';
	import recruitmentData from '#lib/data/suikoden/suikoden-2/recruitment.json';
	import CharacterCell from '#lib/tools/suikoden/components/recruitment-character-cell.svelte';

	type RecruitmentEntry = {
		id: string;
		gameId: number;
		name: string;
		star: string;
		location: string;
		how: string;
		missable: boolean;
		missableNote: string;
		requirements: string[];
	};

	const STATUS = {
		recruited: 'Recruited',
		available: 'Available',
		blocked: 'Blocked'
	} as const;

	type Status = (typeof STATUS)[keyof typeof STATUS];
	type Row = RecruitmentEntry & {
		status: Status;
		portrait: string;
		requirementLabels: string[];
		blockerLabels: string[];
		searchText: string;
	};

	const entries = recruitmentData as RecruitmentEntry[];
	const statusOptions: Status[] = [STATUS.available, STATUS.blocked, STATUS.recruited];

	const progress = createLocalStorageState({
		recruited: {} as Record<string, boolean>
	});

	let statusFilter = $state<Record<string, boolean>>({});
	let optionFilter = $state<Record<string, boolean>>({});

	function isRecruited(id: string) {
		return !!progress.recruited[id];
	}

	function setRecruited(id: string, value: boolean) {
		progress.recruited = { ...progress.recruited, [id]: value };
	}

	const recruitedCount = $derived(entries.filter((entry) => isRecruited(entry.id)).length);
	const recruitedStarCount = $derived.by(() => {
		let count = entries.filter((entry) => entry.star !== 'None' && isRecruited(entry.id)).length;
		const checkedIn = (ids: string[]) => ids.filter(isRecruited).length;
		count -= Math.max(0, checkedIn(['kasumi', 'valeria']) - 1);
		count -= Math.max(0, checkedIn(['ridley-wizen', 'boris-wizen']) - 1);
		count -= Math.max(0, checkedIn(['feather', 'sigfried', 'abizboah']) - 2);
		return count;
	});
	const castleLevel = $derived(
		recruitedStarCount >= 101 ? 4 : recruitedStarCount >= 61 ? 3 : recruitedStarCount >= 31 ? 2 : 1
	);

	function requirementMet(requirement: string): boolean {
		if (requirement.startsWith('any:')) {
			return requirement.slice('any:'.length).split('|').some(requirementMet);
		}
		if (requirement.startsWith('castle:')) {
			return castleLevel >= Number(requirement.slice('castle:'.length));
		}
		if (requirement.startsWith('count:')) {
			return recruitedStarCount >= Number(requirement.slice('count:'.length));
		}
		if (requirement.startsWith('recruit:')) {
			return isRecruited(requirement.slice('recruit:'.length));
		}
		return false;
	}

	function isManual(requirement: string) {
		return requirement.startsWith('manual:');
	}

	function requirementLabel(requirement: string): string {
		if (requirement.startsWith('any:')) {
			return requirement.slice('any:'.length).split('|').map(requirementLabel).join(' or ');
		}
		if (requirement.startsWith('castle:')) return `Castle Level ${requirement.slice('castle:'.length)}`;
		if (requirement.startsWith('count:')) return `${requirement.slice('count:'.length)} Stars`;
		if (requirement.startsWith('manual:')) return requirement.slice('manual:'.length);
		if (requirement.startsWith('recruit:')) {
			const id = requirement.slice('recruit:'.length);
			return `Recruit ${entries.find((entry) => entry.id === id)?.name ?? id}`;
		}
		return requirement;
	}

	function blockers(entry: RecruitmentEntry) {
		return entry.requirements.filter((requirement) => !isManual(requirement) && !requirementMet(requirement));
	}

	function recruitmentStatus(entry: RecruitmentEntry): Status {
		if (isRecruited(entry.id)) return STATUS.recruited;
		if (blockers(entry).length) return STATUS.blocked;
		return STATUS.available;
	}

	function statusClass(status: Status) {
		if (status === STATUS.recruited) return 'text-green-300';
		if (status === STATUS.available) return 'text-accent';
		return 'text-white/50';
	}

	const rows = $derived.by<Row[]>(() =>
		entries.map((entry) => {
			const blockerLabels = blockers(entry).map(requirementLabel);
			const requirementLabels = entry.requirements.map(requirementLabel);
			return {
				...entry,
				status: recruitmentStatus(entry),
				portrait: `/suikoden/suikoden-2/portraits/${String(entry.gameId).padStart(3, '0')}.png`,
				requirementLabels,
				blockerLabels,
				searchText: [entry.name, entry.star, entry.location, entry.how, entry.missableNote, ...requirementLabels].join(
					' '
				)
			};
		})
	);

	const availableCount = $derived(rows.filter((row) => row.status === STATUS.available).length);
	const filteredRows = $derived.by(() => {
		const selectedStatuses = Object.keys(statusFilter).filter((key) => statusFilter[key]);
		return rows.filter((row) => {
			if (selectedStatuses.length && !selectedStatuses.includes(row.status)) return false;
			if (optionFilter.missable && !row.missable) return false;
			return true;
		});
	});

	const columns: Column<Row>[] = [
		{
			key: 'name',
			label: 'Character',
			width: '18%',
			searchValue: (row) => row.searchText,
			renderComponent: (row) => ({
				component: CharacterCell,
				props: { name: row.name, portrait: row.portrait, checked: isRecruited(row.id), missable: row.missable }
			})
		},
		{
			key: 'status',
			label: 'Status',
			width: '9%',
			sortValue: (row) => statusOptions.indexOf(row.status),
			class: (row) => statusClass(row.status),
			value: (row) => row.status
		},
		{
			key: 'location',
			label: 'Location',
			width: '18%',
			value: (row) => row.location
		},
		{
			key: 'how',
			label: 'Recruitment',
			width: '55%',
			class: 'whitespace-pre-line',
			value: (row) => {
				const requirements = row.blockerLabels.length
					? `Blocked by: ${row.blockerLabels.join(', ')}`
					: row.requirements.filter(isManual).map(requirementLabel).join(', ');
				const missable = row.missable ? `Missable: ${row.missableNote}` : '';
				const requirementLine = requirements
					? row.blockerLabels.length
						? requirements
						: `Requires: ${requirements}`
					: '';
				return [row.how, requirementLine, missable].filter(Boolean).join('\n');
			}
		}
	];

	function toggleRow(row: Row) {
		if (row.status === STATUS.blocked) return;
		setRecruited(row.id, !isRecruited(row.id));
	}
</script>

<div class="flex flex-col gap-4">
	<div class="flex flex-wrap gap-x-6 gap-y-1 text-sm">
		<div><span class="opacity-60">Recruited</span> {recruitedCount}/{entries.length}</div>
		<div><span class="opacity-60">Available</span> {availableCount}</div>
		<div><span class="opacity-60">Castle</span> Level {castleLevel}</div>
	</div>

	<FilterBar>
		<CheckboxChipGroup label="Status" options={statusOptions} bind:checked={statusFilter} />
		<CheckboxChipGroup
			label="Options"
			options={[{ value: 'missable', label: 'Missable only' }]}
			bind:checked={optionFilter}
			showActions={false}
		/>
	</FilterBar>

	<DataTable
		{columns}
		rows={filteredRows}
		onRowClick={toggleRow}
		rowKey={(row) => row.id}
		rowClass={(row) => (row.status === STATUS.blocked ? 'opacity-65' : undefined)}
		resetPageOnRowsChange={false}
	/>
</div>

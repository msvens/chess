<script lang="ts">
	/**
	 * The release history. Ports `app/changelog/page.tsx`.
	 *
	 * The entries are generated from CHANGELOG.md and written in English only. The
	 * page's own headings are translated; the Next page hardcoded them in English.
	 */
	import { Badge, type BadgeTone } from '@msvens/mellow-ui';
	import type { ChangelogEntry } from '$lib/data/changelog';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';

	let { entries }: { entries: ChangelogEntry[] } = $props();

	let t = $derived(getTranslation(language.current).pages.changelog);

	// Keep a Changelog's section names. Anything else stays muted.
	const sectionTones: Partial<Record<string, BadgeTone>> = {
		Added: 'success',
		Changed: 'info',
		Fixed: 'warning',
		Removed: 'error'
	};

	// Not a status, so no tone: a colour of its own.
	const INFRASTRUCTURE = 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
</script>

<h1 class="mb-2 text-3xl font-light text-fg">{t.title}</h1>
<p class="mb-8 text-fg-muted">{t.subtitle}</p>

{#each entries as entry (entry.version)}
	<div class="mb-8 border-b border-line pb-8 last:border-0">
		<div class="mb-4 flex items-baseline gap-3">
			<h2 class="text-xl font-medium text-fg">
				{entry.version === 'Unreleased' ? t.unreleased : `v${entry.version}`}
			</h2>
			{#if entry.date}
				<span class="text-sm text-fg-muted">{entry.date}</span>
			{/if}
		</div>
		{#each entry.sections as section (section.type)}
			<div class="mb-4">
				<Badge
					tone={sectionTones[section.type]}
					class={section.type === 'Infrastructure' ? INFRASTRUCTURE : undefined}
					>{section.type}</Badge
				>
				<ul class="mt-2 space-y-1 text-fg-muted">
					{#each section.items as item, i (i)}
						<li class="flex items-start">
							<span class="mr-2 text-fg-muted">•</span>
							<span>{item}</span>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
{/each}

<script lang="ts">
	/**
	 * The feedback form. Ports `app/contact/page.tsx`.
	 *
	 * Posts straight to Formspree from the browser. Formspree allows that
	 * cross-origin, so unlike the SSF API it needs no proxy.
	 *
	 * With no endpoint it shows a placeholder rather than a form that could only
	 * fail.
	 */
	import { Button, TextField } from '@msvens/mellow-ui';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';

	type Status = 'idle' | 'sending' | 'success' | 'error';

	let { endpoint }: { endpoint: string | undefined } = $props();

	let t = $derived(getTranslation(language.current).pages.contact);

	let email = $state('');
	let message = $state('');
	let status = $state<Status>('idle');

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (!endpoint) return;

		status = 'sending';
		try {
			const response = await fetch(endpoint, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, message })
			});
			if (response.ok) {
				status = 'success';
				email = '';
				message = '';
			} else {
				status = 'error';
			}
		} catch {
			status = 'error';
		}
	}
</script>

{#if !endpoint}
	<div class="p-6 text-center">
		<p class="text-gray-600 dark:text-gray-400">{t.underConstruction}</p>
	</div>
{:else if status === 'success'}
	<div
		class="rounded-lg border border-green-200 bg-green-50 p-6 text-center dark:border-green-800 dark:bg-green-900/20"
	>
		<p class="text-green-800 dark:text-green-200">{t.form.success}</p>
	</div>
{:else}
	<form onsubmit={submit} class="space-y-6">
		<TextField
			type="email"
			name="email"
			label={t.form.email}
			required
			bind:value={email}
			placeholder={t.form.emailPlaceholder}
			disabled={status === 'sending'}
		/>

		<TextField
			name="message"
			label={t.form.message}
			required
			rows={6}
			bind:value={message}
			placeholder={t.form.messagePlaceholder}
			disabled={status === 'sending'}
		/>

		{#if status === 'error'}
			<div
				class="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20"
			>
				<p class="text-sm text-red-800 dark:text-red-200">{t.form.error}</p>
			</div>
		{/if}

		<Button type="submit" color="primary" disabled={status === 'sending'} class="w-full sm:w-auto">
			{status === 'sending' ? t.form.sending : t.form.submit}
		</Button>
	</form>
{/if}

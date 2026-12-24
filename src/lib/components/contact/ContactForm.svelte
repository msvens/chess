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
	import { Button, Notice, TextField } from '@msvens/mellow-ui';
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
		<p class="text-fg-muted">{t.underConstruction}</p>
	</div>
{:else if status === 'success'}
	<Notice tone="success" live>{t.form.success}</Notice>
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
			resize="none"
			bind:value={message}
			placeholder={t.form.messagePlaceholder}
			disabled={status === 'sending'}
		/>

		{#if status === 'error'}
			<Notice tone="error" live>{t.form.error}</Notice>
		{/if}

		<Button type="submit" color="primary" disabled={status === 'sending'} class="w-full sm:w-auto">
			{status === 'sending' ? t.form.sending : t.form.submit}
		</Button>
	</form>
{/if}

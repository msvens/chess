<script lang="ts">
	/**
	 * Breathing room between the navbar and the page.
	 *
	 * The navbar is sticky (in flow), so this is only the gap: 32px, which keeps the
	 * distance pages had below the old fixed bar. 'no_spacing' is none at all.
	 *
	 * `height` also accepts any CSS length.
	 */
	interface PageSpacingProps {
		height?: 'default' | 'no_spacing' | (string & {});
		class?: string;
	}

	let { height = 'default', class: cls = '' }: PageSpacingProps = $props();

	let resolved = $derived(height === 'default' ? '32px' : height === 'no_spacing' ? '0px' : height);
</script>

<div style="height: {resolved}" class={cls}></div>

<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<title>Fiqry | Software Engineer</title>
	<meta
		name="description"
		content="Full stack engineer with a backend focus. I build business applications, system integrations and AI features."
	/>

	<!-- Open Graph / Facebook / LinkedIn -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://fiqry.dev/" />
	<meta property="og:title" content="Fiqry | Software Engineer" />
	<meta
		property="og:description"
		content="Full stack engineer with a backend focus. I build business applications, system integrations and AI features."
	/>
	<meta property="og:image" content="https://fiqry.dev/og-image.png" />

	<!-- Twitter -->
	<meta property="twitter:card" content="summary_large_image" />
	<meta property="twitter:title" content="Fiqry | Software Engineer" />
	<meta
		property="twitter:description"
		content="Full stack engineer with a backend focus. I build business applications, system integrations and AI features."
	/>
	<meta property="twitter:image" content="https://fiqry.dev/og-image.png" />
</svelte:head>
{@render children()}

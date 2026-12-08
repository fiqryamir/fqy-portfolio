<script lang="ts">
	import Architecture from '$lib/Architecture.svelte';
	import Terminal from '$lib/Terminal.svelte';
	import { profile } from '$lib/data';
	import { resolve } from '$app/paths';

	let { data } = $props();
	let project = $derived(data.project);
	let study = $derived(data.caseStudy);

	const titles = {
		problem: 'THE PROBLEM',
		screenshot: 'SCREENSHOT',
		architecture: 'ARCHITECTURE',
		built: 'WHAT I BUILT',
		deepDive: 'DEEP DIVE',
		try: 'TRY IT',
		result: 'RESULT'
	};
	type Section = keyof typeof titles;

	// Only the sections this project has content for, numbered in order
	let sections = $derived(
		(
			[
				['problem', true],
				['screenshot', !!project.image],
				['architecture', !!project.diagram],
				['built', true],
				['deepDive', !!study.deepDive],
				['try', !!project.terminal],
				['result', true]
			] as [Section, boolean][]
		)
			.filter(([, show]) => show)
			.map(([key]) => key)
	);
</script>

<svelte:head>
	<title>{project.title} case study | {profile.shortName}</title>
	<meta name="description" content={project.desc} />
	<meta property="og:title" content="{project.title} case study | {profile.shortName}" />
	<meta property="og:description" content={project.desc} />
</svelte:head>

<div class="min-h-screen p-4 font-sans text-black selection:bg-black selection:text-white md:p-6">
	<div class="overflow-hidden rounded-xl border border-gray-200 bg-white">
		<!-- HEADER -->
		<header class="flex h-16 items-center border-b border-gray-200">
			<a
				href="{resolve('/')}#projects"
				class="flex h-full items-center border-r border-gray-200 px-6 font-mono text-[10px] font-bold transition-colors hover:bg-black hover:text-white"
			>
				← BACK
			</a>
			<div class="flex-1 px-6 font-mono text-[10px] font-bold text-gray-400 uppercase">
				{profile.name} // CASE_STUDY
			</div>
			<a
				href={profile.resume}
				target="_blank"
				class="flex h-full items-center border-l border-gray-200 bg-green-500 px-4 font-mono text-[10px] font-bold transition-colors hover:bg-black hover:text-white md:px-6"
			>
				RESUME<span class="hidden opacity-60 sm:inline">.PDF ↗</span>
			</a>
		</header>

		<!-- TITLE -->
		<section class="grid border-b border-gray-200 md:grid-cols-12">
			<div class="p-8 md:col-span-8 md:border-r md:border-gray-200 md:p-12">
				<p class="mb-4 font-mono text-xs text-gray-500">
					// {project.year} · {project.status}
				</p>
				<h1 class="text-6xl leading-[0.85] font-black tracking-tighter uppercase md:text-8xl">
					{project.title}
				</h1>
				<p class="mt-4 font-mono text-sm text-gray-500">{project.subtitle}</p>
				<p class="mt-8 max-w-2xl text-lg leading-relaxed font-medium">{project.desc}</p>
			</div>
			<dl class="flex flex-col font-mono text-xs md:col-span-4">
				<div class="border-t border-gray-200 p-8 md:border-t-0">
					<dt class="mb-2 text-[10px] text-gray-400">// MY_ROLE</dt>
					<dd class="font-sans text-base leading-snug font-bold">{project.role}</dd>
				</div>
				<div class="border-t border-gray-200 p-8">
					<dt class="mb-3 text-[10px] text-gray-400">// STACK</dt>
					<dd class="flex flex-wrap gap-2">
						{#each project.stack as tech (tech)}
							<span class="border border-gray-200 px-1.5 py-0.5 text-[10px] uppercase">{tech}</span>
						{/each}
					</dd>
				</div>
				{#if project.links?.length}
					<div class="border-t border-gray-200 p-8">
						<dt class="mb-3 text-[10px] text-gray-400">// LINKS</dt>
						<dd class="flex flex-wrap gap-2 font-bold">
							{#each project.links as link (link.url)}
								<a
									href={link.url}
									target="_blank"
									rel="noopener noreferrer"
									class="border border-black px-3 py-2 transition-colors hover:bg-black hover:text-white"
								>
									{link.label} ↗
								</a>
							{/each}
						</dd>
					</div>
				{/if}
			</dl>
		</section>

		<!-- BODY: one row per section, label on the left -->
		{#each sections as section, n (section)}
			<section
				class="grid border-b border-gray-200 md:grid-cols-12 {section === 'result'
					? 'bg-black text-white'
					: ''}"
			>
				<h2
					class="p-8 pb-0 font-mono text-xs font-bold md:col-span-3 md:border-r md:p-12 {section ===
					'result'
						? 'text-green-400 md:border-white/20'
						: 'text-gray-400 md:border-gray-200'}"
				>
					0{n + 1} // {titles[section]}
				</h2>
				<div class="min-w-0 p-8 md:col-span-9 md:p-12">
					{#if section === 'problem'}
						<p class="max-w-3xl text-lg leading-relaxed">{study.problem}</p>
					{:else if section === 'screenshot' && project.image}
						<img
							src={project.image}
							alt="Screenshot of {project.title}"
							class="w-full border border-gray-200"
						/>
					{:else if section === 'architecture' && project.diagram}
						<div class="border border-gray-200 bg-gray-50 p-6">
							<Architecture diagram={project.diagram} />
						</div>
					{:else if section === 'built'}
						<ul class="max-w-3xl space-y-4">
							{#each study.built as item (item)}
								<li class="flex items-start gap-4">
									<span class="mt-2.5 h-1.5 w-1.5 shrink-0 bg-black"></span>
									<p class="text-base leading-relaxed md:text-lg">{item}</p>
								</li>
							{/each}
						</ul>
					{:else if section === 'deepDive' && study.deepDive}
						<h3 class="mb-6 text-3xl font-black tracking-tighter uppercase md:text-4xl">
							{study.deepDive.title}
						</h3>
						<div class="max-w-3xl space-y-4 text-base leading-relaxed md:text-lg">
							{#each study.deepDive.body as paragraph (paragraph)}
								<p>{paragraph}</p>
							{/each}
						</div>
						{#if study.deepDive.diagram}
							<div class="mt-8 border border-gray-200 bg-gray-50 p-6">
								<Architecture diagram={study.deepDive.diagram} legend={false} />
							</div>
						{/if}
					{:else if section === 'try' && project.terminal}
						<div class="max-w-xl"><Terminal lines={project.terminal} /></div>
					{:else if section === 'result'}
						<ul class="max-w-3xl space-y-3">
							{#each study.result as item (item)}
								<li class="text-xl leading-snug font-bold md:text-2xl">{item}</li>
							{/each}
						</ul>
					{/if}
				</div>
			</section>
		{/each}

		<!-- NEXT -->
		<a
			href={resolve('/projects/[slug]', { slug: data.next.slug })}
			class="group flex items-center justify-between p-8 transition-colors hover:bg-black hover:text-white md:p-12"
		>
			<div>
				<p class="font-mono text-[10px] text-gray-400">// NEXT_CASE_STUDY</p>
				<p class="mt-2 text-4xl font-black tracking-tighter uppercase md:text-6xl">
					{data.next.title}
				</p>
			</div>
			<span class="text-4xl transition-transform group-hover:translate-x-2">→</span>
		</a>
	</div>
</div>

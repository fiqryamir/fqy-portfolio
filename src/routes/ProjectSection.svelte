<script lang="ts">
	import { featuredProjects, otherProjects } from '$lib/data';
	import Architecture from '$lib/Architecture.svelte';
	import Terminal from '$lib/Terminal.svelte';
	import { resolve } from '$app/paths';
</script>

<section class="relative w-full border-b border-gray-200 bg-white font-sans text-black">
	<div class="relative grid w-full grid-cols-1 md:grid-cols-12">
		<!-- BACKGROUND GRID LINES (Matches Experience Section) -->
		<div class="pointer-events-none absolute inset-0 grid grid-cols-12">
			<div class="col-span-3 h-full border-r border-gray-200"></div>
			<div class="col-span-9 h-full"></div>
		</div>

		<!-- LEFT COL: Sticky Title (3 Cols) -->
		<div class="relative hidden md:col-span-3 md:block">
			<div
				class="sticky top-0 flex min-h-[calc(100vh-7rem)] flex-col justify-between border-r border-gray-200 p-8"
			>
				<div>
					<span class="block text-9xl font-bold tracking-tighter opacity-10">PROJ</span>
					<div class="mt-4 h-1 w-12 bg-black"></div>
				</div>

				<div
					class="writing-vertical-lr flex h-full max-h-[40vh] rotate-180 items-center font-mono text-[10px] tracking-widest text-gray-400 uppercase"
				>
					// SELECTED_WORKS_ARCHIVE
				</div>
			</div>
		</div>

		<!-- RIGHT COL (9 Cols) -->
		<div class="relative z-10 min-w-0 bg-white md:col-span-9">
			<!-- HEADER -->
			<div class="border-b border-gray-200 bg-white p-8 md:p-12">
				<h2 class="text-4xl font-black tracking-tighter uppercase md:text-6xl">Projects</h2>
				<p class="mt-2 font-mono text-sm text-gray-500">// SELECTED_WORK</p>
			</div>

			<!-- FEATURED PROJECTS -->
			<div class="flex flex-col">
				{#each featuredProjects as project, i (project.slug)}
					<article class="group relative border-b border-gray-200 bg-white p-8 md:p-12">
						<!-- TOP: ID & Status -->
						<div class="flex items-start justify-between font-mono text-xs">
							<span class="border border-gray-200 px-2 py-0.5">PROJ_0{i + 1}</span>
							<div class="flex items-center gap-2">
								<span
									class="h-2 w-2 rounded-full {project.status === 'DEPLOYED' ||
									project.status === 'INTERNAL'
										? 'bg-green-500'
										: 'bg-gray-300'}"
								></span>
								<span class="text-[10px] font-bold">{project.status}</span>
							</div>
						</div>

						<div
							class="mt-6 grid gap-10 {project.image || project.terminal ? 'lg:grid-cols-2' : ''}"
						>
							<!-- TEXT -->
							<div>
								<div class="mb-2 font-mono text-xs opacity-50">// {project.year}</div>
								<h3 class="mb-1 text-4xl leading-none font-black tracking-tighter uppercase">
									{project.title}
								</h3>
								<p class="mb-4 font-mono text-sm text-gray-500">{project.subtitle}</p>

								<p class="text-base leading-relaxed">{project.desc}</p>

								<p class="mt-4 font-mono text-xs">
									<span class="bg-black px-1.5 py-0.5 font-bold text-white">MY ROLE</span>
									<span class="ml-2 text-gray-700">{project.role}</span>
								</p>

								<ul class="mt-6 space-y-2 font-mono text-xs">
									{#each project.highlights as highlight (highlight)}
										<li class="flex gap-2"><span>+</span>{highlight}</li>
									{/each}
								</ul>

								<div class="mt-6 flex flex-wrap gap-2">
									{#each project.stack as tech (tech)}
										<span
											class="border border-gray-200 px-1.5 py-0.5 font-mono text-[10px] uppercase"
										>
											{tech}
										</span>
									{/each}
								</div>

								<!-- LINKS -->
								<div class="mt-8 flex flex-wrap gap-2 font-mono text-xs font-bold">
									{#if project.caseStudy}
										<a
											href={resolve('/projects/[slug]', { slug: project.slug })}
											class="bg-black px-3 py-2 text-white transition-colors hover:bg-green-500 hover:text-black"
										>
											READ CASE STUDY →
										</a>
									{/if}
									{#each project.links ?? [] as link (link.url)}
										<a
											href={link.url}
											target="_blank"
											rel="noopener noreferrer"
											class="border border-black px-3 py-2 transition-colors hover:bg-black hover:text-white"
										>
											{link.label} ↗
										</a>
									{/each}
								</div>
							</div>

							<!-- VISUAL -->
							{#if project.image || project.terminal}
								<div class="flex flex-col gap-4">
									{#if project.image}
										<img
											src={project.image}
											alt="Screenshot of {project.title}"
											class="w-full border border-gray-200"
											loading="lazy"
										/>
									{/if}
									{#if project.terminal}
										<Terminal lines={project.terminal} />
									{/if}
								</div>
							{/if}
						</div>

						{#if project.diagram}
							<div class="mt-10 min-w-0 border border-gray-200 bg-gray-50 p-6">
								<p class="mb-4 font-mono text-[10px] text-gray-400">// ARCHITECTURE</p>
								<Architecture diagram={project.diagram} />
							</div>
						{/if}

						<!-- DECORATION: Corner Cut -->
						<div
							class="absolute top-0 right-0 h-12 w-12 bg-black transition-colors duration-500 group-hover:bg-green-500"
							style="clip-path: polygon(100% 0, 0 0, 100% 100%);"
						></div>
					</article>
				{/each}
			</div>

			<!-- OTHER WORK -->
			<div class="border-b border-gray-200 p-8 md:p-12">
				<h3 class="text-2xl font-black tracking-tighter uppercase">Other work</h3>
				<p class="mt-1 font-mono text-xs text-gray-500">// WORK_AND_SIDE_PROJECTS_2024–2026</p>
			</div>
			<div class="grid md:grid-cols-2">
				{#each otherProjects as project (project.title)}
					<div
						class="border-b border-gray-200 p-8 transition-colors hover:bg-black hover:text-white md:px-12 md:odd:border-r"
					>
						<div class="flex items-baseline justify-between gap-4">
							<h4 class="text-xl font-bold uppercase">{project.title}</h4>
							<span class="shrink-0 font-mono text-[10px] font-bold opacity-60">
								{project.year} · {project.status}
							</span>
						</div>
						<p class="mt-2 text-sm leading-relaxed">{project.desc}</p>
						<p class="mt-3 font-mono text-[10px] uppercase opacity-60">
							{project.stack.join(' / ')}
						</p>
						{#if project.link}
							<a
								href={project.link}
								target="_blank"
								rel="noopener noreferrer"
								class="mt-4 inline-block border-b border-current font-mono text-[10px] font-bold"
							>
								GITHUB ↗
							</a>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.writing-vertical-lr {
		writing-mode: vertical-lr;
	}
</style>

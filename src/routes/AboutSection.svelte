<script lang="ts">
	import { about, profile } from '$lib/data';
</script>

<section class="relative w-full border-b border-gray-200 bg-white font-sans text-black">
	<div class="relative grid w-full grid-cols-1 md:grid-cols-12">
		<!-- LEFT COLUMN: Label -->
		<div class="relative hidden border-r border-gray-200 p-8 md:col-span-3 md:block">
			<span class="block text-9xl font-bold tracking-tighter opacity-10">ME</span>
			<div class="mt-4 h-1 w-12 bg-black"></div>
			<p class="mt-8 font-mono text-[10px] text-gray-400 uppercase">// USER_PROFILE</p>
		</div>

		<!-- RIGHT COLUMN -->
		<div class="grid md:col-span-9 md:grid-cols-3">
			<!-- Bio -->
			<div class="border-b border-gray-200 p-8 md:col-span-2 md:border-r md:border-b-0 md:p-12">
				<h2 class="mb-8 text-4xl font-black tracking-tighter uppercase md:text-6xl">About</h2>
				<div
					class="max-w-2xl space-y-4 text-base leading-relaxed font-medium text-gray-800 md:text-lg"
				>
					{#each about.paragraphs as paragraph (paragraph)}
						<p>{paragraph}</p>
					{/each}
				</div>
			</div>

			<!-- Facts -->
			<dl class="flex flex-col font-mono text-xs">
				<div class="border-b border-gray-200 p-8">
					<dt class="mb-2 text-[10px] text-gray-400">// EDUCATION</dt>
					<dd class="font-sans text-base leading-tight font-bold">{about.education.school}</dd>
					<dd class="mt-1 text-gray-600">{about.education.degree}</dd>
					<dd class="mt-1 text-gray-400">{about.education.date}</dd>
				</div>
				<div class="border-b border-gray-200 p-8">
					<dt class="mb-2 text-[10px] text-gray-400">// BASED_IN</dt>
					<dd class="font-sans text-base font-bold">{profile.location}</dd>
				</div>
				<div class="p-8">
					<dt class="mb-2 text-[10px] text-gray-400">// STATUS</dt>
					<dd class="flex items-center gap-2 font-sans text-base font-bold">
						<span class="h-2 w-2 shrink-0 rounded-full bg-green-500"></span>
						{profile.availability}
					</dd>
				</div>
			</dl>
		</div>
	</div>
</section>

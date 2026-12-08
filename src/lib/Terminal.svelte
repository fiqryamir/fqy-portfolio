<script lang="ts">
	let { lines }: { lines: string[] } = $props();
</script>

<div class="overflow-hidden border border-gray-800 bg-black font-mono text-xs text-white">
	<div class="flex items-center gap-1.5 border-b border-gray-800 px-3 py-2" aria-hidden="true">
		<span class="h-2 w-2 rounded-full bg-gray-700"></span>
		<span class="h-2 w-2 rounded-full bg-gray-700"></span>
		<span class="h-2 w-2 rounded-full bg-green-500"></span>
	</div>
	<div class="overflow-x-auto p-4 leading-relaxed whitespace-nowrap">
		{#each lines as line, i (i)}
			{#if line.startsWith('#')}
				<div class="text-gray-500">{line}</div>
			{:else}
				<div><span class="text-green-400">$</span> {line}</div>
			{/if}
		{/each}
	</div>
</div>

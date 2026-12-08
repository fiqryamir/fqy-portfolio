<script lang="ts">
	import { diagrams, type DiagramKey } from './diagrams';

	let { diagram, legend = true }: { diagram: DiagramKey; legend?: boolean } = $props();
	const Diagram = $derived(diagrams[diagram]);
</script>

<div>
	<div class="overflow-x-auto">
		<Diagram />
	</div>
	{#if legend}
		<div class="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] text-gray-500">
			<span class="flex items-center gap-2"
				><i class="inline-block h-2.5 w-4 border border-black bg-black"></i> Code I wrote</span
			>
			<span class="flex items-center gap-2"
				><i class="inline-block h-2.5 w-4 border border-black bg-white"></i> Infrastructure</span
			>
			<span class="flex items-center gap-2"
				><i class="inline-block h-2.5 w-4 border border-dashed border-black"></i> External system</span
			>
		</div>
	{/if}
</div>

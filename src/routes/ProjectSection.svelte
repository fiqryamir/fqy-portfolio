<script lang="ts">
	const projects = [
		{
			id: 'PROJ_01',
			title: 'ASITs',
			subtitle: 'Asset & Service Management',
			year: '2025',
			stack: ['SvelteKit', 'NestJS', 'Prisma', 'MySQL', 'BullMQ'],
			desc: 'A platform for organisations to manage their assets, bookings, maintenance and support tickets.',
			status: 'DEPLOYED',
			link: null,
			highlights: [
				'Multi-tenant: each organisation’s data is kept separate',
				'Access controlled by organisation, department and user role',
				'Asset inventory and lifecycle tracking with QR scanning and maps',
				'Reservations and stock requests, with double-booking prevention',
				'Maintenance work orders, preventive schedules and a technician workspace',
				'Reports in CSV, PDF and Excel, plus helpdesk ticket integration',
				'AI chatbot and speech-assisted drafting of field reports'
			]
		},
		{
			id: 'PROJ_02',
			title: 'TRACEY',
			subtitle: 'Enterprise Asset Mgmt',
			year: '2024',
			stack: ['Angular', 'TypeScript', 'Node.js', 'MySQL'],
			desc: 'Tracks company assets and licences, sends expiry reminders and shares data with SAP.',
			status: 'INTERNAL',
			link: null,
			highlights: [
				'Asset retirement and disposal with approval steps',
				'Licence and end-of-life tracking with expiry email reminders',
				'Bulk uploads and data exports',
				'Data exchange with SAP'
			]
		},
		{
			id: 'PROJ_03',
			title: 'Aurora',
			subtitle: 'Request Management',
			year: '2026',
			stack: ['Workflows', 'Access Control', 'History'],
			desc: 'Submit and track internal requests, with a full history of each one.',
			status: 'IN_DEV',
			link: null,
			highlights: [
				'Save drafts, submit, return and resubmit requests',
				'Five-step form for Project ID and purchase requisition requests',
				'Access based on team, project and role',
				'Unique request numbers and a full history of changes'
			]
		},
		{
			id: 'PROJ_04',
			title: 'Smart City',
			subtitle: 'Facility Booking Platform',
			year: '2025',
			stack: ['Next.js', 'TypeScript', 'Docker', 'Nginx'],
			desc: 'Online facility booking for the public, with a dashboard for staff.',
			status: 'IN_DEV',
			link: null,
			highlights: [
				'Search facilities, book a slot and choose a payment method',
				'Staff, person-in-charge and approver accounts per facility',
				'Record of changes to facilities, pricing, promotions and payments',
				'Sign-up and login with multi-factor authentication'
			]
		},
		{
			id: 'PROJ_05',
			title: 'Mount Trail',
			subtitle: 'Hiking Operations App',
			year: '2025',
			stack: ['Mobile', 'REST APIs', 'PHP'],
			desc: 'A hiking app for bookings, permits, payments and emergency SOS.',
			status: 'IN_DEV',
			link: null,
			highlights: [
				'Booking, checkout and payment',
				'Permit generation and QR scanning',
				'Emergency SOS and trail map navigation',
				'Guide assignment and availability management'
			]
		},
		{
			id: 'PROJ_06',
			title: 'Netstack UTHM',
			subtitle: 'Tree Asset Management',
			year: '2026',
			stack: ['Maps', 'Dashboards', 'Bulk Import'],
			desc: 'Records and maps trees, and manages their approval and maintenance.',
			status: 'IN_DEV',
			link: null,
			highlights: [
				'Tree species and category records with photos',
				'Access by area, with approval and maintenance steps',
				'Filtered maps and dashboards',
				'Bulk import and export'
			]
		},
		{
			id: 'PROJ_07',
			title: 'Smartmap Explorer',
			subtitle: 'Configurable Dashboard',
			year: '2024',
			stack: ['React', 'Material-UI', 'Chart.js'],
			desc: 'Lets clients build their own dashboards with maps and charts.',
			status: 'DEPLOYED',
			link: null,
			highlights: [
				'Build and customise widgets for maps, metrics and charts',
				'Real-time data visualisation',
				'Reusable components and API adapters for different data sources'
			]
		},
		{
			id: 'PROJ_08',
			title: 'BullMQ Dash',
			subtitle: 'Open-Source Queue Dashboard',
			year: '2026',
			stack: ['TypeScript', 'React', 'Node.js', 'BullMQ'],
			desc: 'A free tool that helps developers see why background tasks failed.',
			status: 'ALPHA',
			link: 'https://github.com/fiqryamir/bullmq-dash',
			highlights: [
				'See each job’s status, attempts, logs and errors',
				'Search jobs across queues and view workers',
				'Flow graphs and historical metrics',
				'Packages for Express, Fastify, NestJS and the command line'
			]
		}
	];
</script>

<section class="relative w-full border-b border-gray-200 bg-white font-sans text-black">
	<!-- MASTER GRID -->
	<!-- Removed border-l/r to fit the main frame perfectly -->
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

				<!-- Vertical Text -->
				<div
					class="writing-vertical-lr flex h-full max-h-[40vh] rotate-180 items-center font-mono text-[10px] tracking-widest text-gray-400 uppercase"
				>
					// SELECTED_WORKS_ARCHIVE
				</div>
			</div>
		</div>

		<!-- RIGHT COL: The Grid of Cards (9 Cols) -->
		<div class="relative z-10 bg-white md:col-span-9">
			<!-- HEADER -->
			<div class="flex items-end justify-between border-b border-gray-200 bg-white p-8 md:p-12">
				<div>
					<h2 class="text-4xl font-black tracking-tighter uppercase md:text-6xl">Modules</h2>
					<p class="mt-2 font-mono text-sm text-gray-500">// EXECUTABLE_PROGRAMS</p>
				</div>

				<!-- Filter Buttons (Updated Style) -->
				<!-- <div class="hidden gap-2 font-mono text-xs md:flex">
					<button
						class="border border-black bg-black px-3 py-1 text-white transition-all hover:bg-white hover:text-black"
						>[ALL]</button
					>
					<button
						class="border border-gray-200 bg-white px-3 py-1 text-gray-500 transition-all hover:border-black hover:text-black"
						>[WEB]</button
					>
					<button
						class="border border-gray-200 bg-white px-3 py-1 text-gray-500 transition-all hover:border-black hover:text-black"
						>[BACKEND]</button
					>
				</div> -->
			</div>

			<!-- PROJECTS GRID -->
			<div class="flex flex-col">
				{#each projects as project}
					<!-- PROJECT CARD -->
					<!-- 
                       - Added 'border-gray-200' instead of black.
                       - Kept the hover:bg-black effect.
                    -->
					<a
						href={project.link}
						target={project.link ? '_blank' : undefined}
						rel={project.link ? 'noopener noreferrer' : undefined}
						class="group relative flex flex-col overflow-hidden border-b border-gray-200 bg-white p-8 transition-colors duration-500 hover:bg-black hover:text-white md:px-12"
					>
						<!-- BACKGROUND GRID (Visible on Hover) -->
						<div
							class="pointer-events-none absolute inset-0 grid grid-cols-6 opacity-0 transition-opacity duration-500 group-hover:opacity-10"
						>
							{#each Array(6) as _}
								<div class="h-full border-r border-white"></div>
							{/each}
						</div>

						<!-- TOP: ID & Status -->
						<div class="z-10 flex items-start justify-between font-mono text-xs">
							<span
								class="border border-gray-200 px-2 py-0.5 transition-colors group-hover:border-white"
							>
								{project.id}
							</span>
							<div class="flex items-center gap-2">
								<span class="relative flex h-2 w-2">
									<span
										class="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-0 group-hover:opacity-100"
									></span>
									<span
										class="relative inline-flex h-2 w-2 rounded-full bg-gray-300 transition-colors group-hover:bg-green-500"
									></span>
								</span>
								<span class="text-[10px] font-bold">{project.status}</span>
							</div>
						</div>

						<!-- MIDDLE: The Content -->
						<div class="relative z-10 mt-6">
							<!-- Year -->
							<div
								class="mb-2 font-mono text-xs opacity-50 transition-opacity group-hover:opacity-100"
							>
								// COPYRIGHT {project.year}
							</div>

							<!-- Title -->
							<h3
								class="mb-1 text-3xl leading-none font-bold uppercase transition-transform duration-300 group-hover:translate-x-2"
							>
								{project.title}
							</h3>
							<h4
								class="mb-4 font-mono text-sm opacity-60 transition-transform delay-75 duration-300 group-hover:translate-x-2 group-hover:opacity-100"
							>
								{project.subtitle}
							</h4>

							<!-- Description -->
							<p class="max-w-2xl text-sm leading-relaxed">
								{project.desc}
							</p>

							{#if project.highlights}
								<ul class="mt-4 space-y-2 font-mono text-xs">
									{#each project.highlights as highlight}
										<li class="flex gap-2"><span>+</span>{highlight}</li>
									{/each}
								</ul>
							{/if}
						</div>

						<!-- BOTTOM: Tech Stack -->
						<div
							class="z-10 mt-6 flex flex-wrap gap-2 border-t border-gray-200 pt-4 transition-colors group-hover:border-white/30"
						>
							{#each project.stack as tech}
								<span
									class="border border-transparent px-1.5 py-0.5 font-mono text-[10px] uppercase group-hover:border-white"
								>
									{tech}
								</span>
							{/each}
						</div>

						<!-- DECORATION: Corner Cut -->
						<div
							class="absolute top-0 right-0 h-12 w-12 bg-black transition-colors duration-500 group-hover:bg-white"
							style="clip-path: polygon(100% 0, 0 0, 100% 100%);"
						></div>
					</a>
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

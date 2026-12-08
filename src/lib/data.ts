// All portfolio content lives here, so the home page and the case-study pages stay in step.
import type { DiagramKey } from './diagrams';

export const profile = {
	name: 'Muhammad Fiqry',
	shortName: 'Fiqry',
	title: 'Software Engineer',
	summary:
		'Full stack engineer with a backend focus. I build business applications, system integrations and AI features.',
	location: 'Kuala Lumpur, Malaysia',
	availability: 'Open to backend & full-stack roles',
	email: 'mfiqry@outlook.com',
	resume: '/resume.pdf',
	links: {
		linkedin: 'https://linkedin.com/in/fiqrymuhammad',
		github: 'https://github.com/fiqryamir'
	}
};

export const about = {
	paragraphs: [
		'I’m a full stack engineer at Telekom Malaysia with nearly three years of experience. Most of my work is on the backend: data models, workflows, access control, background jobs and integrations with systems like SAP and Freshservice.',
		'I’m drawn to problems where correctness matters: never creating a duplicate transaction, keeping each customer’s data separate, and being able to recover when something fails. I take features from requirements through testing to deployment.',
		'I’ve also trained operations teams across Malaysia on the products I build. Outside work, I build BullMQ Dash, an open-source tool that helps developers see why background jobs failed.'
	],
	education: {
		school: 'Universiti Teknologi Malaysia',
		degree: 'Bachelor of Computer Science (Computer Network and Security), Honours',
		date: 'Graduated July 2023',
		location: 'Skudai, Johor'
	}
};

export const jobs = [
	{
		role: 'Full Stack Engineer',
		company: 'Telekom Malaysia',
		location: 'Kuala Lumpur, WP',
		period: 'May 2024 — Present',
		tech: ['TypeScript', 'NestJS', 'SvelteKit', 'Angular', 'MySQL', 'Prisma', 'Redis', 'BullMQ'],
		points: [
			'Build multi-tenant business applications, from the database to the screens.',
			'Made pages load about 50% faster for over 200 internal users by improving APIs and the database.',
			'Integrate external systems such as Freshservice and SAP, with background jobs that are safe to retry.',
			'Maintain the core modules of an inherited asset management system.',
			'Built deployment, backup and recovery tooling, and end-to-end browser tests.',
			'Trained operations teams in Peninsular Malaysia and Sabah, and presented our product at an internal innovation showcase.'
		]
	},
	{
		role: 'Frontend Engineer',
		company: 'TM R&D',
		location: 'Cyberjaya, Selangor',
		period: 'Jan 2024 — Apr 2024',
		tech: ['JavaScript', 'Webix', 'JIRA', 'Agile'],
		points: [
			'Built and maintained screens for a workforce management system using JavaScript and Webix.',
			'Worked in an Agile (Scrum) team, using JIRA to plan and track tasks.'
		]
	}
];

export type Project = {
	slug: string;
	title: string;
	subtitle: string;
	year: string;
	status: 'DEPLOYED' | 'INTERNAL' | 'ALPHA' | 'IN_DEV';
	stack: string[];
	desc: string;
	/** What I personally did on the project. */
	role: string;
	highlights: string[];
	links?: { label: string; url: string }[];
	/** Optional screenshot in /static, e.g. '/projects/asits.png'. Shown on the card and case study. */
	image?: string;
	/** Optional command-line snippet shown as a terminal. */
	terminal?: string[];
	/** Architecture diagram, from src/lib/diagrams. */
	diagram?: DiagramKey;
	caseStudy?: {
		problem: string;
		built: string[];
		/** One hard problem, explained in depth. */
		deepDive?: { title: string; body: string[]; diagram?: DiagramKey };
		result: string[];
	};
};

export const featuredProjects: Project[] = [
	{
		slug: 'bullmq-dash',
		title: 'BullMQ Dash',
		subtitle: 'Open-Source Queue Dashboard',
		year: '2026',
		status: 'ALPHA',
		stack: ['TypeScript', 'React', 'Node.js', 'BullMQ', 'Redis', 'XYFlow'],
		desc: 'A free tool that helps developers see why background jobs failed. Embed it in your app or run it on its own.',
		role: 'Author and maintainer',
		highlights: [
			'Job detail that tells what happened first: state, outcome, attempts, logs, stack trace',
			'Search jobs across every queue, with flow graphs and historical metrics',
			'Six packages: core API, UI, Express, Fastify and NestJS adapters, and a CLI',
			'Published on npm, with release automation, docs and an API reference'
		],
		links: [
			{ label: 'GITHUB', url: 'https://github.com/fiqryamir/bullmq-dash' },
			{ label: 'DOCS', url: 'https://fiqryamir.github.io/bullmq-dash/' },
			{ label: 'NPM', url: 'https://www.npmjs.com/package/@bullmq-dash/standalone' }
		],
		terminal: ['pnpm add @bullmq-dash/standalone', 'npx bullmq-dash', '# → http://localhost:3000'],
		diagram: 'bullmq-dash',
		caseStudy: {
			problem:
				'When a BullMQ job fails, developers need to know what happened to it. Existing dashboards show the job’s fields, but leave you to piece the story together yourself, and some gaps have been open for years.',
			built: [
				'A job detail view that leads with the verdict: state and latest outcome first, then attempts, timing, worker, logs, stack trace, payload, result and flow relationships.',
				'It only shows what BullMQ and Redis still hold. Missing information is named as a gap, never guessed or shown as an empty value. Tests check the difference for every job state.',
				'Job search across every queue, whole-queue flow graphs and historical queue metrics.',
				'A framework-neutral core with adapters for Express, Fastify and NestJS, and a standalone CLI that only listens on localhost by default.',
				'An API that mirrors bull-board, so existing users can switch without rewriting their setup.'
			],
			result: [
				'Six packages published on npm (1.0.0-alpha), with Changesets release automation.',
				'Docs site with a guide for each framework and a generated API reference.'
			]
		}
	},
	{
		slug: 'asits',
		title: 'ASITs',
		subtitle: 'Asset & Service Management',
		year: '2025–2026',
		status: 'DEPLOYED',
		stack: [
			'SvelteKit',
			'NestJS',
			'Prisma',
			'MySQL',
			'Redis',
			'BullMQ',
			'Docker',
			'GitHub Actions',
			'Playwright'
		],
		desc: 'A multi-tenant platform for organisations to manage their assets, bookings, maintenance, reports and support tickets.',
		role: 'Full stack engineer: core workflows, Freshservice integration, AI features and deployment tooling',
		highlights: [
			'Every request checked by organisation, department and role',
			'Freshservice ticket integration that never creates duplicates, even when calls fail',
			'Reports in CSV, PDF and Excel, generated in the background',
			'AI that suggests field reports and maintenance priorities, with a person approving each one',
			'189 end-to-end browser tests passing against the real stack'
		],
		diagram: 'asits',
		caseStudy: {
			problem:
				'Organisations needed one place to manage their assets, bookings, maintenance and support tickets. Each organisation’s data had to stay separate, each user could only see what their role allows, and tickets had to reach the company’s Freshservice service desk reliably.',
			built: [
				'Multi-tenant access control by organisation, department and role, with sensitive fields hidden by role.',
				'Bookings and stock requests that change state inside database transactions, so an asset can’t be booked twice.',
				'Maintenance work orders, preventive maintenance schedules and a workspace for technicians.',
				'Reports built in the database and exported in the background through BullMQ, with history, deduplication and a permission re-check before download.',
				'AI features behind a provider-neutral layer: speech-assisted field reports, suggested fields and maintenance priorities. Every suggestion is reviewed by a person, and usage is limited per organisation.',
				'Deployment tooling: rolling releases with rollback, a migration gate, backup and restore, and recovery of queued work if Redis is lost.'
			],
			deepDive: {
				title: 'No duplicate tickets',
				body: [
					'Sending a ticket to Freshservice can succeed while the response is lost or the worker crashes. A plain retry would then open a second ticket.',
					'So each submission is saved first as an intent with an idempotency key, inside the same transaction as the change that caused it. A worker marks the attempt before calling Freshservice, and status comes back through webhooks, with polling as a fallback.',
					'If the outcome is unknown, the system never resends blindly: it matches strictly against Freshservice, or sends the case to a person to review. Circuit breakers work per organisation, so one customer’s outage doesn’t affect the others.'
				],
				diagram: 'asits-ticket-flow'
			},
			result: [
				'Live in two separate environments, released from the same pipeline.',
				'189 end-to-end browser journeys passing on the real stack; 11 defects found and fixed along the way.'
			]
		}
	},
	{
		slug: 'tracey',
		title: 'TRACEY',
		subtitle: 'Enterprise Asset Management',
		year: '2024–2026',
		status: 'INTERNAL',
		stack: ['Angular', 'TypeScript', 'Node.js', 'MySQL', 'Redis', 'SonarQube'],
		desc: 'Tracks company assets and software licences through their whole life, sends expiry reminders and shares data with SAP.',
		role: 'Primary maintainer of the core modules',
		highlights: [
			'Licence and end-of-life tracking with scheduled expiry reminders',
			'Reminder batches saved as fixed snapshots, so late replies are checked correctly',
			'Two-way file-based data exchange with SAP',
			'77 code-quality findings fixed and 62 frontend tests added'
		],
		diagram: 'tracey',
		caseStudy: {
			problem:
				'An inherited system that tracks assets and software licences. Owners get reminders before licences expire, and asset data has to stay in step with SAP. Replies to reminders could arrive days later, when the list of overdue items had already changed.',
			built: [
				'Licence lifecycle, end-of-life tracking, asset retirement with approvals, and bulk responses.',
				'Reminder batches saved as fixed snapshots, each with its own response link. A late reply is checked against what the owner was actually sent, and old links still work, with a warning.',
				'Two-way file-based data exchange with SAP.',
				'Safer asset deletion: archiving with a preview of what will be affected.',
				'Exports for field teams that refuse to run if their scope filters fail to load, instead of exporting everything.',
				'Modernised legacy code: simplified complex functions and improved accessibility.'
			],
			result: [
				'77 code-quality findings fixed (34 backend, 43 frontend) and 12 complex functions simplified.',
				'62 new frontend tests, and 46 custom controls replaced with accessible native buttons.'
			]
		}
	}
];

export type OtherProject = {
	title: string;
	year: string;
	status: string;
	desc: string;
	stack: string[];
	link?: string;
};

export const otherProjects: OtherProject[] = [
	{
		title: 'Aurora',
		year: '2026',
		status: 'IN_DEV',
		desc: 'Internal request management: drafts, submit, return and resubmit, a five-step form with rules shared by frontend and backend, team-scoped access and a full change history.',
		stack: ['Workflows', 'Access Control']
	},
	{
		title: 'Smart City',
		year: '2025–2026',
		status: 'IN_DEV',
		desc: 'Public facility booking with staff, person-in-charge and approver roles per facility, and an audit trail of every pricing, promotion and payment change.',
		stack: ['Next.js', 'TypeScript', 'Docker', 'Nginx']
	},
	{
		title: 'Mount Trail',
		year: '2025',
		status: 'IN_DEV',
		desc: 'A hiking app for bookings, permits with QR scanning, payments, guide assignment and emergency SOS.',
		stack: ['Mobile', 'REST APIs', 'PHP']
	},
	{
		title: 'Smartmap Explorer',
		year: '2024',
		status: 'DEPLOYED',
		desc: 'Lets clients build their own dashboards with maps and charts.',
		stack: ['React', 'Material-UI', 'Chart.js']
	},
	{
		title: 'MUASuite',
		year: '2026',
		status: 'SIDE_PROJECT',
		desc: 'Business tools for makeup artists: bookings, and a travel-fee estimator with venue search.',
		stack: ['SvelteKit', 'Supabase', 'TypeScript', 'Cloudflare']
	},
	{
		title: 'Netstack UTHM',
		year: '2026',
		status: 'IN_DEV',
		desc: 'Records and maps trees, with approval and maintenance steps and bulk import.',
		stack: ['Maps', 'Dashboards']
	}
];

export const skills = [
	{ category: 'LANGUAGES', items: ['TypeScript', 'JavaScript', 'SQL', 'Python', 'Dart'] },
	{
		category: 'FRONTEND',
		items: ['SvelteKit', 'React', 'Next.js', 'Angular', 'Flutter', 'HTML5', 'CSS3', 'Chart.js']
	},
	{
		category: 'BACKEND',
		items: ['Node.js', 'NestJS', 'Express.js', 'Prisma', 'BullMQ', 'REST APIs']
	},
	{ category: 'DATABASES', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
	{
		category: 'DEVOPS & QUALITY',
		items: ['Docker', 'GitHub Actions', 'Nginx', 'PM2', 'Playwright', 'SonarQube', 'Git', 'JIRA']
	}
];

/** Where a skill was used, worked out from project stacks so it never drifts. */
export function usedIn(skill: string): string[] {
	return [...featuredProjects, ...otherProjects]
		.filter((p) => p.stack.includes(skill))
		.map((p) => p.title);
}

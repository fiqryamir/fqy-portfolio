import { error } from '@sveltejs/kit';
import { featuredProjects } from '$lib/data';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	featuredProjects.filter((p) => p.caseStudy).map((p) => ({ slug: p.slug }));

export const load: PageLoad = ({ params }) => {
	const index = featuredProjects.findIndex((p) => p.slug === params.slug);
	const project = featuredProjects[index];
	if (!project?.caseStudy) error(404, 'Case study not found');

	const withStudies = featuredProjects.filter((p) => p.caseStudy);
	const next = withStudies[(withStudies.indexOf(project) + 1) % withStudies.length];
	return { project, caseStudy: project.caseStudy, next };
};

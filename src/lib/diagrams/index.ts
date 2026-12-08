import type { Component } from 'svelte';
import Asits from './Asits.svelte';
import AsitsTicketFlow from './AsitsTicketFlow.svelte';
import BullmqDash from './BullmqDash.svelte';
import Tracey from './Tracey.svelte';

export const diagrams = {
	'bullmq-dash': BullmqDash,
	asits: Asits,
	'asits-ticket-flow': AsitsTicketFlow,
	tracey: Tracey
} satisfies Record<string, Component>;

export type DiagramKey = keyof typeof diagrams;

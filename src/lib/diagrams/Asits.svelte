<svg
	class="arch"
	viewBox="0 0 780 330"
	role="img"
	aria-label="ASITs architecture: SvelteKit app, NestJS API with tenant and role guard, MySQL, BullMQ, Freshservice and AI provider"
>
	<defs>
		<marker
			id="asits-a"
			viewBox="0 0 10 10"
			refX="9"
			refY="5"
			markerWidth="7"
			markerHeight="7"
			orient="auto-start-reverse"
		>
			<path d="M0,0 L10,5 L0,10 z" fill="#000" />
		</marker>
		<marker
			id="asits-s"
			viewBox="0 0 10 10"
			refX="1"
			refY="5"
			markerWidth="7"
			markerHeight="7"
			orient="auto"
		>
			<path d="M10,0 L0,5 L10,10 z" fill="#000" />
		</marker>
	</defs>

	<g class="node"
		><rect x="10" y="135" width="150" height="60" /><text x="85" y="160" text-anchor="middle"
			>SvelteKit app</text
		><text class="small" x="85" y="178" text-anchor="middle">QR scanning · maps</text></g
	>

	<rect class="zone" x="195" y="10" width="330" height="310" rx="4" />
	<text class="zone-label" x="205" y="27">NESTJS API</text>
	<g class="node core"
		><rect x="210" y="128" width="115" height="74" /><text x="267" y="152" text-anchor="middle"
			>Tenant &amp;</text
		><text x="267" y="168" text-anchor="middle">role guard</text><text
			class="small"
			x="267"
			y="187"
			text-anchor="middle">org · dept · role</text
		></g
	>
	<g class="node core"
		><rect x="352" y="35" width="160" height="46" /><text x="432" y="55" text-anchor="middle"
			>Bookings &amp; assets</text
		><text class="small" x="432" y="71" text-anchor="middle">no double bookings</text></g
	>
	<g class="node core"
		><rect x="352" y="91" width="160" height="46" /><text x="432" y="111" text-anchor="middle"
			>Maintenance</text
		><text class="small" x="432" y="127" text-anchor="middle">work orders · schedules</text></g
	>
	<g class="node core"
		><rect x="352" y="147" width="160" height="46" /><text x="432" y="167" text-anchor="middle"
			>Reports</text
		><text class="small" x="432" y="183" text-anchor="middle">CSV · PDF · Excel</text></g
	>
	<g class="node core"
		><rect x="352" y="203" width="160" height="46" /><text x="432" y="223" text-anchor="middle"
			>Freshservice sync</text
		><text class="small" x="432" y="239" text-anchor="middle">no duplicate tickets</text></g
	>
	<g class="node core"
		><rect x="352" y="259" width="160" height="46" /><text x="432" y="279" text-anchor="middle"
			>AI assistant</text
		><text class="small" x="432" y="295" text-anchor="middle">suggests → human accepts</text></g
	>

	<g class="node"
		><rect x="575" y="35" width="195" height="50" /><text x="672" y="56" text-anchor="middle"
			>MySQL (Prisma)</text
		><text class="small" x="672" y="73" text-anchor="middle">transactional state changes</text></g
	>
	<g class="node"
		><rect x="575" y="125" width="195" height="50" /><text x="672" y="146" text-anchor="middle"
			>Redis · BullMQ</text
		><text class="small" x="672" y="163" text-anchor="middle">exports · ticket jobs</text></g
	>
	<g class="node ext"
		><rect x="575" y="205" width="195" height="50" /><text x="672" y="226" text-anchor="middle"
			>Freshservice</text
		><text class="small" x="672" y="243" text-anchor="middle">webhook + polling fallback</text></g
	>
	<g class="node ext"
		><rect x="575" y="270" width="195" height="50" /><text x="672" y="291" text-anchor="middle"
			>AI provider</text
		><text class="small" x="672" y="308" text-anchor="middle">provider-neutral runtime</text></g
	>

	<path class="edge" marker-end="url(#asits-a)" d="M160 165 L208 165" />
	<text class="lbl" x="166" y="157">HTTP</text>
	<path class="edge" marker-end="url(#asits-a)" d="M325 150 L350 58" />
	<path class="edge" marker-end="url(#asits-a)" d="M325 158 L350 114" />
	<path class="edge" marker-end="url(#asits-a)" d="M325 165 L350 170" />
	<path class="edge" marker-end="url(#asits-a)" d="M325 175 L350 226" />
	<path class="edge" marker-end="url(#asits-a)" d="M325 185 L350 282" />
	<path class="edge" marker-end="url(#asits-a)" d="M512 58 L573 58" />
	<path class="edge" marker-end="url(#asits-a)" d="M512 114 L573 70" />
	<path class="edge" marker-end="url(#asits-a)" d="M512 170 L573 155" />
	<text class="lbl" x="522" y="155">async</text>
	<path
		class="edge"
		marker-end="url(#asits-a)"
		marker-start="url(#asits-s)"
		d="M514 226 L573 230"
	/>
	<path class="edge" marker-end="url(#asits-a)" d="M512 282 L573 292" />
</svg>

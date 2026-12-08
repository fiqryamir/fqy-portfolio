<svg
	class="arch"
	viewBox="0 0 780 300"
	role="img"
	aria-label="BullMQ Dash architecture: host app adapters, core API, React UI, BullMQ and Redis"
>
	<defs>
		<marker
			id="bmq-a"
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
			id="bmq-s"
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

	<rect class="zone" x="10" y="10" width="180" height="280" rx="4" />
	<text class="zone-label" x="20" y="28">YOUR APP</text>
	<g class="node"
		><rect x="25" y="45" width="150" height="40" /><text x="100" y="70" text-anchor="middle"
			>Express</text
		></g
	>
	<g class="node"
		><rect x="25" y="100" width="150" height="40" /><text x="100" y="125" text-anchor="middle"
			>Fastify</text
		></g
	>
	<g class="node"
		><rect x="25" y="155" width="150" height="40" /><text x="100" y="180" text-anchor="middle"
			>NestJS</text
		></g
	>
	<g class="node core"
		><rect x="25" y="228" width="150" height="46" /><text x="100" y="248" text-anchor="middle"
			>Standalone CLI</text
		><text class="small" x="100" y="264" text-anchor="middle">binds localhost</text></g
	>

	<rect class="zone" x="225" y="10" width="340" height="280" rx="4" />
	<text class="zone-label" x="235" y="28">@BULLMQ-DASH/*</text>
	<g class="node core"
		><rect x="245" y="95" width="150" height="60" /><text x="320" y="121" text-anchor="middle"
			>Adapter</text
		><text class="small" x="320" y="139" text-anchor="middle">express · fastify · nestjs</text></g
	>
	<g class="node core"
		><rect x="430" y="45" width="125" height="58" /><text x="492" y="69" text-anchor="middle"
			>React UI</text
		><text class="small" x="492" y="87" text-anchor="middle">XYFlow flow graphs</text></g
	>
	<g class="node core"
		><rect x="430" y="170" width="125" height="58" /><text x="492" y="194" text-anchor="middle"
			>Core API</text
		><text class="small" x="492" y="212" text-anchor="middle">REST contract</text></g
	>

	<g class="node"
		><rect x="605" y="145" width="160" height="44" /><text x="685" y="172" text-anchor="middle"
			>BullMQ queues</text
		></g
	>
	<g class="node"
		><rect x="605" y="228" width="160" height="44" /><text x="685" y="255" text-anchor="middle"
			>Redis</text
		></g
	>

	<path class="edge" marker-end="url(#bmq-a)" d="M175 65 C215 65 215 112 243 112" />
	<path class="edge" marker-end="url(#bmq-a)" d="M175 120 L243 120" />
	<path class="edge" marker-end="url(#bmq-a)" d="M175 175 C215 175 215 132 243 132" />
	<path class="edge" marker-end="url(#bmq-a)" d="M175 251 C220 251 220 145 243 145" />
	<path class="edge" marker-end="url(#bmq-a)" d="M395 110 L428 80" />
	<text class="lbl" x="392" y="80">serves</text>
	<path class="edge" marker-end="url(#bmq-a)" d="M395 140 L428 190" />
	<text class="lbl" x="372" y="185">mounts</text>
	<path class="edge" marker-end="url(#bmq-a)" d="M492 103 L492 168" />
	<text class="lbl" x="499" y="140">fetch</text>
	<path class="edge" marker-end="url(#bmq-a)" d="M555 199 L603 172" />
	<path class="edge" marker-end="url(#bmq-a)" d="M685 189 L685 226" />
</svg>

<svg
	class="arch wide"
	viewBox="0 0 900 430"
	role="img"
	aria-label="Sequence for submitting a Freshservice ticket without creating duplicates"
>
	<defs>
		<marker
			id="flow-a"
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
			id="flow-s"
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
		><rect x="30" y="15" width="120" height="36" /><text x="90" y="38" text-anchor="middle"
			>User</text
		></g
	>
	<g class="node core"
		><rect x="210" y="15" width="120" height="36" /><text x="270" y="38" text-anchor="middle"
			>API</text
		></g
	>
	<g class="node"
		><rect x="390" y="15" width="120" height="36" /><text x="450" y="38" text-anchor="middle"
			>MySQL</text
		></g
	>
	<g class="node core"
		><rect x="570" y="15" width="120" height="36" /><text x="630" y="38" text-anchor="middle"
			>Worker</text
		></g
	>
	<g class="node ext"
		><rect x="750" y="15" width="120" height="36" /><text x="810" y="38" text-anchor="middle"
			>Freshservice</text
		></g
	>
	<line class="life" x1="90" y1="51" x2="90" y2="345" />
	<line class="life" x1="270" y1="51" x2="270" y2="345" />
	<line class="life" x1="450" y1="51" x2="450" y2="345" />
	<line class="life" x1="630" y1="51" x2="630" y2="345" />
	<line class="life" x1="810" y1="51" x2="810" y2="345" />

	<path class="edge" marker-end="url(#flow-a)" d="M90 90 L268 90" /><text class="lbl" x="100" y="83"
		>1 submit ticket</text
	>

	<path class="edge" marker-end="url(#flow-a)" d="M270 125 L448 125" /><text
		class="lbl"
		x="280"
		y="118">2 save intent + idempotency key</text
	>

	<path class="edge" marker-end="url(#flow-a)" d="M270 160 L628 160" /><text
		class="lbl"
		x="280"
		y="153">3 enqueue job</text
	>

	<path class="edge ret" marker-end="url(#flow-a)" d="M270 195 L92 195" /><text
		class="lbl"
		x="100"
		y="188">4 accepted · retry = same intent</text
	>

	<path class="edge" marker-end="url(#flow-a)" d="M630 230 L452 230" /><text
		class="lbl"
		x="460"
		y="223">5 mark attempt started</text
	>

	<path class="edge" marker-end="url(#flow-a)" d="M630 265 L808 265" /><text
		class="lbl"
		x="638"
		y="258">6 create ticket + key</text
	>

	<path class="edge ret" marker-end="url(#flow-a)" d="M810 300 L272 300" /><text
		class="lbl"
		x="640"
		y="293">7 status via webhook, polling fallback</text
	>

	<path class="edge" marker-end="url(#flow-a)" d="M270 335 L448 335" /><text
		class="lbl"
		x="280"
		y="328">8 reconcile outcome</text
	>

	<rect x="210" y="362" width="660" height="52" fill="#000" />
	<text x="228" y="384" fill="#22c55e">Outcome unknown?</text>
	<text class="small" x="390" y="384" style="fill:#e5e7eb"
		>Never resend blindly. Match strictly against the service desk,</text
	><text class="small" x="390" y="400" style="fill:#e5e7eb"
		>otherwise send to human review. Circuit breakers are per organisation.</text
	>
</svg>

<svg
	class="arch"
	viewBox="0 0 780 325"
	role="img"
	aria-label="TRACEY architecture: Angular app, Node.js API, notification batches, SAP file exchange"
>
	<defs>
		<marker
			id="tracey-a"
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
			id="tracey-s"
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
		><rect x="10" y="85" width="140" height="44" /><text x="80" y="112" text-anchor="middle"
			>Angular app</text
		></g
	>

	<rect class="zone" x="185" y="10" width="265" height="290" rx="4" />
	<text class="zone-label" x="195" y="27">NODE.JS API</text>
	<g class="node core"
		><rect x="205" y="38" width="225" height="50" /><text x="317" y="59" text-anchor="middle"
			>Asset retirement</text
		><text class="small" x="317" y="76" text-anchor="middle">approvals · bulk upload · archive</text
		></g
	>
	<g class="node core"
		><rect x="205" y="112" width="225" height="50" /><text x="317" y="133" text-anchor="middle"
			>Licence tracking</text
		><text class="small" x="317" y="150" text-anchor="middle">EOL/EOS · expiry milestones</text></g
	>
	<g class="node core"
		><rect x="205" y="196" width="225" height="62" /><text x="317" y="217" text-anchor="middle"
			>Notification batches</text
		><text class="small" x="317" y="234" text-anchor="middle">immutable snapshot per send</text
		><text class="small" x="317" y="248" text-anchor="middle">replies checked vs. original</text></g
	>

	<g class="node"
		><rect x="500" y="38" width="270" height="44" /><text x="635" y="65" text-anchor="middle"
			>MySQL · Redis</text
		></g
	>
	<g class="node ext"
		><rect x="500" y="112" width="270" height="50" /><text x="635" y="133" text-anchor="middle"
			>SAP</text
		><text class="small" x="635" y="150" text-anchor="middle">two-way file exchange</text></g
	>
	<g class="node ext"
		><rect x="500" y="200" width="270" height="50" /><text x="635" y="221" text-anchor="middle"
			>Asset owner email</text
		><text class="small" x="635" y="238" text-anchor="middle">batch-specific response link</text></g
	>

	<path class="edge" marker-end="url(#tracey-a)" d="M150 100 L203 66" />
	<path class="edge" marker-end="url(#tracey-a)" d="M150 114 L203 136" />
	<path class="edge" marker-end="url(#tracey-a)" d="M430 60 L498 60" />
	<path
		class="edge"
		marker-end="url(#tracey-a)"
		marker-start="url(#tracey-s)"
		d="M432 78 L498 128"
	/>
	<text class="lbl" x="468" y="94">files</text>
	<path class="edge" marker-end="url(#tracey-a)" d="M317 162 L317 194" />
	<text class="lbl" x="324" y="183">scheduled</text>
	<path class="edge" marker-end="url(#tracey-a)" d="M430 222 L498 222" />
	<text class="lbl" x="447" y="215">send</text>
	<path class="edge ret" marker-end="url(#tracey-a)" d="M635 250 C635 292 330 292 330 260" />
	<text class="lbl" x="400" y="316">owner replies, maybe days later</text>
</svg>

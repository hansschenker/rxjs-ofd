# OFD specification and teaching methodology

An Operator Family Diagram (OFD) presents operators as variants of a common reactive intention. Its purpose is to reduce cognitive load: teach the shared abstraction once, then distinguish concrete behavior through policies.

![Anatomy](../diagrams/anatomy.svg)

A family diagram has five concise elements:

1. Family name — generalized intention such as buffering, coordination or flattening.
2. Stream shape — succinct Cω notation, qualifying variants with different shapes.
3. One characteristic question — the policy axis that differentiates members.
4. Branches — policy label → concrete operator name(s) → behavior.
5. Common invariant — what remains the same across the members.

Detailed semantic notes belong below the diagram: trigger, state, timing, lifecycle, cancellation and sharing. A common shape does not imply identical completion or error behavior. No implicit sharing unless the operator explicitly changes subscription topology.

The palette marks Value, Count, Time, Signal and Execution perspectives; labels carry meaning independently of color. Every SVG includes an accessible title and description. Asterisks indicate proposed/custom operators.

## OFD and OSD

![Learning methodology](../diagrams/learning-method.svg)

- Intuition: discover the generalized intention.
- OFD: compare related operators and policy variations.
- OSD: describe one operator's shape using Cω types.
- Marble diagram: align source(s), operator and sink on a common time axis; show durations and cancellation.
- Specification: state transitions and action policies (While–When, Mealy or Given–When–Then).
- Verification: test the observable contract.

OFD explains relationships between operators, OSD explains input/output shapes, and marble diagrams give concrete traces. The three complement one another.

## Extending the catalogue

Edit data/families.json. Each family has a stable id, title, shape, question, policy rows, summary and lifecycle notes. Each row has policy, operators, behavior and primary axis. Run node scripts/generate.mjs to regenerate the SVGs, atlas and offline explorer; use --check to verify byte-for-byte consistency.

Next extensions: projection, querying, measurement, sequence extension, creation sources, and a completeness audit against RxJS 7.8.2 exports. Families may overlap where useful.

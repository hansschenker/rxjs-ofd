# RxJS OFD — Operator Family Diagrams

**Learn the intention once. Understand the policies. Derive the individual operators.**

A visual, semantic learning methodology for RxJS 7.8.2, initiated by Hans Schenker and developed together with **ChatGPT (OpenAI GPT-6.2), AI co-author and main contributor to the OFD design, diagrams, and semantic documentation**.

Instead of memorizing a long list of operators, learn the underlying families and the policies that distinguish their members.

```text
Operator = Intention + Policy
```

This is a teaching and design principle, not a claim that every operator can be derived from one universal implementation.

![Anatomy of an OFD](diagrams/anatomy.svg)

## Browse the atlas

- [Complete illustrated family atlas](ATLAS.md)
- [Standalone interactive family explorer](index.html) — download/open locally; no dependencies or network needed.
- [OFD specification and learning methodology](docs/methodology.md)
- [Value, Count, Time, Signal and Execution](docs/semantic-dimensions.md)
- [Machine-readable family catalogue](data/families.json)

| Family | Characteristic question | Diagram |
| --- | --- | --- |
| Conditional propagation | What permits a value to pass? | [OFD 01](diagrams/01-conditional-propagation.svg) |
| Boundary control | What opens or closes propagation? | [OFD 02](diagrams/02-boundary-control.svg) |
| Buffering and windowing | What determines group boundaries? | [OFD 03](diagrams/03-buffering-windowing.svg) |
| Rate regulation | Which value survives an interval? | [OFD 04](diagrams/04-rate-regulation.svg) |
| Flattening | What happens when an inner stream arrives? | [OFD 05](diagrams/05-flattening.svg) |
| Coordination | What triggers a combined value? | [OFD 06](diagrams/06-coordination.svg) |
| Accumulation | How is state constructed and exposed? | [OFD 07](diagrams/07-accumulation.svg) |
| Distinctness | What history is remembered? | [OFD 08](diagrams/08-distinctness.svg) |
| Reiteration and recovery | What follows a terminal signal? | [OFD 09](diagrams/09-reiteration-recovery.svg) |
| Sharing | How is execution distributed? | [OFD 10](diagrams/10-sharing.svg) |
| Timing and scheduling | Which aspect of execution timing is controlled? | [OFD 11](diagrams/11-timing-scheduling.svg) |
| Notification and lifecycle | How are protocol signals handled? | [OFD 12](diagrams/12-notification-lifecycle.svg) |

### Example: buffering and windowing

![Buffering and windowing family diagram](diagrams/03-buffering-windowing.svg)

### Example: rate regulation

![Selection and control policies](diagrams/rate-regulation-matrix.svg)

## OFD and OSD

OFD explains relationships **between operators**. [OSD (Operator Shape Diagram)](https://github.com/hansschenker/rxjs-osd) explains the input/output shape of an individual operator. Marble diagrams explain behavior over time. A state-transition specification and executable tests complete the picture.

![Learning methodology](diagrams/learning-method.svg)

## Scope

The initial atlas contains twelve overlapping teaching families, not an exhaustive or mutually exclusive classification of the API. Proposed operators are explicitly marked with an asterisk. See [rxjs-when](https://github.com/hansschenker/rxjs-when) for the separate reactive conditional-combinator project. Official references: [RxJS API](https://rxjs.dev/api), [operator guide](https://rxjs.dev/guide/operators), [7.8.2 source tag](https://github.com/ReactiveX/rxjs/tree/7.8.2).

## Regenerate

Requires Node.js 18+ and no third-party dependencies.

```sh
node scripts/generate.mjs
node scripts/generate.mjs --check
```

The JSON catalogue is the source of truth for the generated family SVGs, atlas and offline HTML explorer. The generator also writes the supporting diagrams.

## Contributors

- **Hans Schenker** — project initiator; FRP teaching direction and family-based learning idea.
- **ChatGPT (OpenAI GPT-6.2)** — AI co-author and main contributor to the OFD concept, semantic classification, visual design, diagram generation, documentation and explorer.

See [CONTRIBUTORS.md](CONTRIBUTORS.md) and [CITATION.cff](CITATION.cff) for attribution and citation information.

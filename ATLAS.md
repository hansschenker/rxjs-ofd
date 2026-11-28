# RxJS Operator Family Atlas

**Learn the intention once. Understand the policies. Derive the individual operators.**

T* denotes an Observable of T; [T] an array; × a tuple or product of inputs; T? zero or one next value. Stream shapes omit lifecycle.

An asterisk marks a proposal or custom operator; families overlap. This is an initial teaching atlas, not an exhaustive API inventory.

## 01. Conditional propagation

![Conditional propagation](diagrams/01-conditional-propagation.svg)

filter receives value and index. The proposed when requires an initial Boolean and emits only on source next. partition does not automatically share execution; partitionWhen in rxjs-when uses explicit ref-counted sharing.

## 02. Boundary control

![Boundary control](diagrams/02-boundary-control.svg)

take terminates after its quota; skip opens after its quota. takeWhile completes on predicate failure (optionally including the failing value); skipWhile opens permanently. takeLast emits at completion; skipLast holds back a trailing queue. Notifier completion without next is not a boundary for takeUntil/skipUntil.

## 03. Buffering and windowing

![Buffering and windowing](diagrams/03-buffering-windowing.svg)

Count, time and toggle variants may overlap or leave gaps depending on configuration. Windows are live inner streams; subscribe promptly. Source completion closes outstanding groups with operator-specific details. Cancellation releases active controls and timers.

## 04. Rate regulation

![Rate regulation](diagrams/04-rate-regulation.svg)

sample takes a notifier; audit, debounce and throttle take duration selectors in their signal forms. throttle defaults to leading only. Completion behavior differs: debounceTime flushes pending value on completion; sampleTime does not automatically flush. Cancellation disposes scheduled work and controls.

## 05. Flattening

![Flattening](diagrams/05-flattening.svg)

The outer stream determines arrival times. mergeMap can queue when concurrency is bounded; concatMap serializes. switchMap cancels subscriptions, not necessarily external effects. exhaustMap does not queue rejected arrivals. Completion waits for relevant active/queued inner work; errors and downstream unsubscription tear down active subscriptions.

## 06. Coordination

![Coordination](diagrams/06-coordination.svg)

zip queues unmatched values. combineLatest retains one value per input and waits until each has emitted; withLatestFrom requires initialized auxiliaries. forkJoin emits only if every input has emitted and completed; it cannot emit while a required input never completes.

## 07. Accumulation

![Accumulation](diagrams/07-accumulation.svg)

State belongs to an individual subscription unless shared. scan does not emit the seed by itself. reduce without a seed emits no value for an empty source; seeded reduce can emit its seed. mergeScan allows overlap subject to concurrency; switchScan replaces the active inner. Final aggregators require completion.

## 08. Distinctness

![Distinctness](diagrams/08-distinctness.svg)

distinct may grow its key set indefinitely without flushing. distinctUntilChanged compares with the last emitted value/key, not the most recent discarded value. Comparator and key selector semantics are user-defined. distinctWithin is a design proposal, not an implemented or fully specified API.

## 09. Reiteration and recovery

![Reiteration and recovery](diagrams/09-reiteration-recovery.svg)

repeat and retry support counts and delay policies. repeatWhen/retryWhen are legacy notifier variants deprecated in favor of delay configuration. A resubscription may recreate cold-source work; it cannot restart an already terminal hot Subject. onErrorResumeNext is a creation function; onErrorResumeNextWith is pipeable. Cancellation tears down active work and pending delays.

## 10. Sharing

![Sharing](diagrams/10-sharing.svg)

share has configurable connector and reset behavior. shareReplay has bufferSize/windowTime and refCount policies; default refCount is false. Plain share does not replay. connect subscribes to the selector result before connecting the source, enabling coordinated branches for synchronous sources. Hot producers may already be running.

## 11. Timing and scheduling

![Timing and scheduling](diagrams/11-timing-scheduling.svg)

Time originates in sources, notifiers and schedulers. delay does not delay a source error. In RxJS 7, delayWhen releases on duration next, not completion alone. observeOn schedules next/error/complete; subscribeOn schedules upstream subscription. timeout can select a replacement. Cancellation disposes scheduled work controlled by the subscription.

## 12. Notification and lifecycle

![Notification and lifecycle](diagrams/12-notification-lifecycle.svg)

Unsubscription is not a notification and materialize does not turn it into a value. Materialized terminal notifications are emitted as next values followed by completion. finalize runs on completion, error or unsubscription. tap can cause an error if the user function throws.

## Supporting diagrams

![Semantic dimensions](diagrams/semantic-dimensions.svg)

![Rate regulation matrix](diagrams/rate-regulation-matrix.svg)

![Learning methodology](diagrams/learning-method.svg)

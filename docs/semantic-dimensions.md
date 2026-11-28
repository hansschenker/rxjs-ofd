# Value, Count, Time, Signal and Execution

![Family of families](../diagrams/semantic-dimensions.svg)

An event occurrence can conceptually be modeled as (t, v). Its ordinal index n is derived from the sequence; RxJS notifications need not contain a timestamp or index as a payload field.

| Perspective | Question | Representative policies |
| --- | --- | --- |
| Value | What flows? | Projection, predicate, key comparison |
| Count | How many / at which position? | Count boundary, position, queue length |
| Time | When does it flow? | Duration, recency, sampling, deadline |
| Signal | Upon what occurrence? | External notifier, changing control Behavior |
| Execution | How does it run? | Subscription, concurrency, cancellation, sharing |

These are complementary perspectives, not five formally independent mathematical dimensions. Count is derived from occurrences; a signal is itself a stream and may or may not be clock-driven. The axes can be combined.

## The Value–Time condition pair

```text
filter :: (T → Boolean) → T* → T*
when   :: Boolean* → T* → T*
```

In an ideal FRP event model, filter selects occurrences using p(v), while when selects using b(t), where b is a Boolean Behavior. The proposed RxJS when samples the latest delivered Boolean at source next; it does not evaluate historical event timestamps. It requires initialization. A generalized context-dependent predicate can combine current value and current context. See [rxjs-when](https://github.com/hansschenker/rxjs-when).

## Semantic correspondences

| Intention | One policy | Another policy |
| --- | --- | --- |
| Transformation | map: transform payload | delay: shift delivery time |
| Conditional propagation | filter: value predicate | when*: changing Boolean |
| Buffering | bufferCount: occurrence boundary | bufferTime: duration boundary |
| Windowing | windowCount: occurrence boundary | windowTime: duration boundary |
| Limiting | take: quota | takeUntil(timer(d)): duration cutoff |
| Measurement | pairwise + value difference | timeInterval: time difference |
| Coordination | zip: ordinal position | combineLatest: latest state |
| Retention | shareReplay bufferSize | shareReplay windowTime |

Conceptual correspondences are not categorical dualities. map preserves logical occurrence ordering for successful projection; delay schedules delivery and need not preserve terminal timing. timeInterval includes the interval from subscription to first value; pairwise waits for a second value.

## Deriving operator families

![Rate regulation matrix](../diagrams/rate-regulation-matrix.svg)

Separate intention and control policy. In rate regulation, selection choices are audit, debounce, throttle and sample; control forms are duration and signal. The signal forms differ: sample uses a notifier, the others duration selectors.

For flattening, the characteristic axis is concurrency and cancellation: overlap, queue, replace, ignore while busy. For sharing, subscription topology and retention. Not every intention has a meaningful Value–Time counterpart.

**Learn the intention once. Understand the policies. Derive the individual operators.**

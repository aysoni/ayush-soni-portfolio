## Background

Our discrepancy detection platform — OR Imperium — originally used synchronous REST calls between services. Service A would call Service B, which called Service C, and so on. When processing millions of inventory records, timeouts cascaded. One slow downstream service would take down the whole pipeline.

We evaluated Kafka and RabbitMQ before choosing Kafka. Here's the honest comparison.

## Where They Differ

### Message Retention
RabbitMQ deletes messages once consumed. Kafka retains them for a configurable period (we use 7 days). This was critical for us — we needed the ability to replay entire comparison runs when bugs were found downstream.

### Throughput
Kafka is built for high-throughput sequential writes. RabbitMQ is built for flexible routing with lower latency. For batch record comparison — millions of events in a run — Kafka's sequential log model was a natural fit.

### Consumer Groups
Kafka's consumer group model let us run multiple independent consumers against the same topic. Our audit service, alerting service, and remediation service all consume the same `discrepancy.detected` topic independently. With RabbitMQ, we'd need to duplicate messages across queues.

## Our Implementation

```java
// Producer — publish detected discrepancy
@Service
public class DiscrepancyEventPublisher {
    private final KafkaTemplate<String, DiscrepancyEvent> kafkaTemplate;

    public void publish(DiscrepancyEvent event) {
        kafkaTemplate.send("discrepancy.detected", event.getRecordId(), event);
    }
}

// Consumer — remediation service
@KafkaListener(topics = "discrepancy.detected", groupId = "remediation-service")
public void handle(DiscrepancyEvent event) {
    remediationWorkflow.trigger(event);
}
```

## What I'd Tell My Past Self

1. **Schema Registry is not optional at scale.** Use Confluent Schema Registry or AWS Glue — producer/consumer schema drift will burn you in production.
2. **Partition count is hard to change later.** Overprovision early. We started with 3 partitions and had to increase — painful.
3. **Dead letter topics from day one.** Don't add them after your first production incident.
4. **Idempotent consumers.** Always design consumers to handle duplicate delivery. Kafka guarantees at-least-once by default.

## When RabbitMQ Is Better

Choose RabbitMQ when you need: complex routing logic (topic exchanges, headers), per-message TTL, priority queues, or low-latency pub/sub with small payloads. It's also simpler to operate at smaller scale.

Kafka wins when you need: high throughput, message replay, event sourcing, or fan-out to many independent consumers.

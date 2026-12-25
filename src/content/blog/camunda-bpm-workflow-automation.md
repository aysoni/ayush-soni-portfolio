## The Manual Mess We Inherited

When I joined the OR Imperium project, the discrepancy remediation process looked like this:

1. Engineer spots a discrepancy alert in a dashboard
2. Engineer manually files a Jira ticket
3. Ticket goes to a network team queue (days of wait)
4. Network team investigates and updates the ticket
5. Change goes through a manual approval from a manager
6. Engineer closes the ticket and marks the record resolved

Every step was manual, undocumented, and unmeasurable. Audit teams had no visibility. SLA tracking was a spreadsheet.

We replaced this with Camunda BPM.

## What is Camunda BPM?

Camunda is an open-source workflow and decision automation engine. You model processes as BPMN diagrams, and Camunda executes them — tracking state, routing tasks, and calling external services.

The killer feature: your Spring Boot app calls Camunda's API to start and progress workflows, so business logic stays in Java while process orchestration lives in the BPMN model.

## Our BPMN Process

```
[Discrepancy Detected] → [Auto-classify severity]
  → HIGH: [Create Jira + Page on-call] → [Manager approval] → [Resolve]
  → LOW:  [Create Jira] → [Team queue] → [Resolve]
  → [Audit log throughout]
```

## Spring Boot Integration

```java
@Service
public class RemediationWorkflowService {
    private final RuntimeService runtimeService;

    public void startRemediation(DiscrepancyEvent event) {
        Map<String, Object> variables = Map.of(
            "discrepancyId", event.getId(),
            "severity", event.getSeverity(),
            "affectedSystem", event.getSystem()
        );
        runtimeService.startProcessInstanceByKey("discrepancy-remediation", variables);
    }
}

// External task worker — auto-classification
@Component
public class SeverityClassifierWorker implements ExternalTaskHandler {
    @Override
    public void execute(ExternalTask task, ExternalTaskService service) {
        String system = (String) task.getVariable("affectedSystem");
        String severity = classifySeverity(system);
        service.complete(task, Map.of("severity", severity));
    }
}
```

## Results

| Metric | Before | After |
|--------|--------|-------|
| Manual steps per remediation | ~6 | ~2 |
| Average resolution time | 3–5 days | 18 hours |
| Manual intervention rate | 100% | ~50% |
| Audit trail completeness | Spreadsheet | Full BPMN history |

## When to Use Camunda

Use it when: you have multi-step approval workflows, need full audit trails, want to visualise process state, or your business process involves humans + automated systems working together.

Don't use it for: simple request/response flows, pure event streaming (Kafka does that better), or when you just need a scheduled job.

The 50% manual intervention reduction was real — and it made our compliance team very happy.

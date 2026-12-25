## The Problem

On a high-traffic IT governance platform at BT Group, our REST APIs were consistently hitting 400–600ms p95 latency under enterprise load. Dashboards felt sluggish, and users were complaining. The platform ran on Spring Boot backed by Oracle SQL, deployed on WebLogic.

Here's what we did to cut that to sub-200ms.

## 1. Diagnose Before Optimising

Before touching a single line of code, we instrumented everything with Actuator + Micrometer and connected it to a monitoring stack. We identified three culprits:

- **N+1 queries** from lazy-loaded JPA associations
- **Missing indexes** on frequently filtered columns
- **HikariCP pool exhaustion** under concurrent load

## 2. Fix N+1 Queries First

This was the biggest win. We had entities like `DiscrepancyRecord` lazily loading `AuditEntry` lists. A dashboard call fetching 200 records would fire 201 queries.

**Before:**
```java
@OneToMany(fetch = FetchType.LAZY)
private List<AuditEntry> auditEntries;
```

**After — JPQL JOIN FETCH:**
```java
@Query("SELECT d FROM DiscrepancyRecord d LEFT JOIN FETCH d.auditEntries WHERE d.status = :status")
List<DiscrepancyRecord> findByStatusWithAudit(@Param("status") String status);
```

Single query. Massive difference.

## 3. Strategic Indexing on Oracle

We ran `EXPLAIN PLAN` on our worst queries and found full table scans on a `compliance_events` table with 4M+ rows.

```sql
-- Before: full scan
SELECT * FROM compliance_events WHERE tenant_id = ? AND event_date > ?;

-- Added composite index
CREATE INDEX idx_compliance_tenant_date ON compliance_events(tenant_id, event_date DESC);
```

Query cost dropped from 142,000 to 312. Report generation time fell by **40%**.

## 4. Tune HikariCP

Default pool size of 10 was a bottleneck. We tuned for our WebLogic thread count:

```yaml
spring:
  datasource:
    hikari:
      maximum-pool-size: 30
      minimum-idle: 10
      connection-timeout: 20000
      idle-timeout: 300000
      max-lifetime: 1200000
```

## 5. Cache Reference Data with Redis

Lookup tables — roles, status codes, tenant configs — were being queried on every request. We introduced Redis with Spring Cache:

```java
@Cacheable(value = "tenantConfig", key = "#tenantId")
public TenantConfig getConfig(String tenantId) {
    return tenantConfigRepo.findById(tenantId).orElseThrow();
}
```

TTL set to 15 minutes. Database load dropped significantly for read-heavy endpoints.

## Results

| Metric | Before | After |
|--------|--------|-------|
| API p95 latency | ~480ms | ~160ms |
| Report generation | baseline | -40% |
| DB query count per request | 40–200 | 1–5 |

The 30% improvement figure we report is a conservative average across all endpoints — some saw 60–70% gains, others less. The key insight: measure first, optimise second.

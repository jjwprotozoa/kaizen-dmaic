# Field guide

## Compact A3 record

| Field | Evidence to capture |
|---|---|
| Problem | Affected customer, outcome, boundary, impact and deadline |
| Baseline | Source, period, cohort, unit, numerator, denominator, exclusions, age of pending cases |
| Target | Minimum useful gain, decision date and unacceptable side effects |
| Causes | Observation, alternative explanation, disconfirming test, cause of escape |
| Countermeasure | Selected change, owner, scope, effort, expected gain and rejected alternative |
| Verification | Failure replay, ordinary case, boundary case, downstream evidence and residual risk |
| Control | Monitor, cadence, trigger, response, rollback and next review |

Use an existing tracker when possible. Record the source revision and avoid copying private records into reusable examples.

## Worked examples with synthetic data

**Missed information.** A supplier asks twice for the work location. Reconstruct the first request and every linked reply. Check whether the address was available, permitted for sharing, included, delivered and understandable. A recipient asking twice does not establish model failure. Compare a successful exchange. If an address check passes when only one of five sites is present, test a per-site completeness check. Replay all five, a missing site, a restricted site and an amendment. A restricted address needs approved access guidance. Measure repeat questions per distinct thread and incorrect disclosures. Roll back on any unauthorized disclosure.

**Queue growth.** A team has 200 open cases, 40 active and three submitted this week. These counts cannot give conversion rates. Select cases entering in the same period, allow a consistent time to mature and retain only the first qualifying transition per identifier. Track unresolved cases separately. Use the calculator with counts of distinct cases reaching each stage in order.

    python3 scripts/funnel.py screened=100 eligible=60 contacted=50 quoted=10 ready=8 submitted=6

The largest absolute drop is tied at 40 cases. Investigate whether ineligibility was correct before treating the drop as waste. The contacted-to-quoted step retained 20%. Compare location fit, response window, message completeness and provider mix before changing outreach. Count providers separately from cases.

**Reserve capacity.** Define routine allowance, emergency reserve and ceiling for each scarce resource. With synthetic limits of 80 routine and 100 total, test routine usage 79 plus 1, 80 plus 1, urgent usage 99 plus 1, and 100 plus 1. Simulate concurrent workers, weighted requests, resets, timeouts and retries. Preserve the ceiling and pause on uncertain external delivery. Monitor deferred urgent work, duplicates and recovery time. A local counter cannot establish account-wide usage.

## Pilot decision

Set the observation window before comparing outcomes. Include workload mix and any other changes. Keep a change when the measured gain meets the target and guardrails hold. Revert on harmful effects. If evidence is sparse, label the result inconclusive and specify what would resolve it. Avoid repeated checks that consume resources without changing a decision.

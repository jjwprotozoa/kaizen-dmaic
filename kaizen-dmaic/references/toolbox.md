# Method selection by symptom

Use a row when its output will change a decision. Methods overlap. A high-severity defect can warrant immediate containment even if it is rare.

## Unclear goals, customer needs or ownership

| Situation | Method and practical output |
|---|---|
| Competing goals | Hoshin Kanri, catchball and an X-matrix connect strategic outcomes to local measures. Resolve conflicts with the accountable owner. |
| Ambiguous request | Gather Voice of Customer, Business and Process. Translate actual complaints through a CTQ tree into observable critical-to-quality criteria. Use Kano to separate essentials from enhancements and QFD to map needs to design checks. |
| Unclear scope | Draft a project charter and SIPOC with start and end events, suppliers, inputs, process, outputs and customers. Use an in/out frame to prevent scope creep. |
| Handoffs fail | Draw swimlanes or a service blueprint for customer actions, front office and backstage systems. RACI or a responsibility matrix identifies the one accountable owner at each decision. |
| New service | DMADV defines, measures, analyzes, designs and verifies. Use a prototype and acceptance scenarios before scale. |

## Queues, cost and lost time

| Situation | Method and practical output |
|---|---|
| Reports conflict with reality | Gemba and direct observation follow a single item through actual work. Use a time study or random work sampling to quantify touch, wait and rework. |
| Slow cycle | Value stream mapping compares current and future states. Mark value added, necessary support and waste. Compute flow efficiency as value-added time divided by elapsed time on the same clock. |
| Excess motion | Spaghetti diagrams, process charts and click-path analysis reveal repeated navigation, transfers and searches. ECRS eliminates, combines, rearranges or simplifies steps. |
| Visible waste | Scan TIMWOODS for transport, inventory, motion, waiting, overproduction, overprocessing, defects and unused skills. Check uneven demand (mura) and overburden (muri). Record one concrete example per observed loss. |
| Growing backlog | Track arrival and departure rates, WIP age and cumulative flow. In a stable system use Little's Law, average WIP = throughput × average time, with aligned units and boundaries. |
| Missed deadlines | Work backward with critical path, slack and dependency analysis. Use FIFO within priority classes, earliest deadlines and an explicit expedited lane for urgent exceptions. |
| Scarce capacity | Theory of Constraints identifies, exploits, subordinates to and elevates the constraint, then repeats. Use drum-buffer-rope to release work at the constraint's pace. Test whether throughput improves. |
| Batch delays | Kanban, pull, WIP limits, continuous flow and smaller transfer batches shorten feedback. Preserve capacity for urgent work. Use just-in-time only when recovery time permits. |
| Uneven workload | Compare takt (available time / demand) with cycle time. Use Yamazumi work balance charts, heijunka leveling, cross-training and workload balancing. Protect fixed deadlines. |
| Expensive setup | SMED separates work possible before changeover from work requiring downtime. Cache verified inputs with revision invalidation. Use a standard setup checklist. |
| Unreliable equipment or jobs | TPM, preventive maintenance and autonomous checks track downtime, mean time between failures and mean time to recovery. Use OEE only where availability, performance and good output are meaningful. |
| Poor economics | Cost of poor quality separates prevention, appraisal and internal and external failure costs. Compare net contribution per constrained hour, lifecycle cost, payback, sensitivity and break-even. Keep noncash time savings distinct from realized savings. |

## Defects, uncertainty and root causes

| Situation | Method and practical output |
|---|---|
| Missing baseline | Define a data collection plan, operational definitions, sampling frame, check sheet and data dictionary. Reconcile complete cases with a sample of failures and missing records. |
| Inconsistent decisions | Measurement system analysis checks bias, stability and repeatability. Use attribute agreement against labeled examples for classifiers, gauge R&R for repeated continuous measurements. Inspect false positives and false negatives separately. |
| Many failure types | Stratify by channel, cohort, workload and revision. Use a Pareto chart by count and another by cost or severity. The 80/20 split is a heuristic. |
| Seven basic quality tools | Use check sheets for capture, Pareto for ranking, fishbone for hypotheses, histograms for spread, scatter plots for association, control charts for process signals and stratification for mix. Add flowcharts and run charts for sequence. |
| Multiple explanations | Use 5W1H or 5W2H for facts. Build an Ishikawa diagram using people, methods, machines, materials, measurement and environment. Test with Five Whys, Is/Is Not analysis, change analysis and counterexamples. |
| Complex failure | Use fault trees for AND/OR combinations, barrier analysis for escaped defects and bow-tie diagrams for preventive and recovery controls. Reproduce only in a safe environment. |
| Recurring incident | 8D assigns a team, defines the failure, contains it, confirms causes, selects and validates corrective action, prevents recurrence and recognizes contributors. Track CAPA through effectiveness checks. |
| Potential failures | FMEA lists step, failure mode, effect, cause, controls, severity, occurrence, detection and corrective action. Reassess residual risk. Escalate severe hazards independently of multiplied scores. |
| Quality loss | First-pass yield counts items accepted without rework over items attempted. Multiply conditional step yields for rolled throughput yield. DPMO uses defects per million defined opportunities. Keep defective units separate from defect counts. |
| Noisy outcomes | Use medians, percentiles, box plots and run charts. Compare proportions with intervals or Fisher's exact test for sparse independent counts. Use paired methods for matched observations. Check independence, sample size and effect size before claiming improvement. |
| Variation over time | Select I-MR for individual continuous values, X-bar/R or X-bar/S for rational subgroups, p/np for defective proportions/counts and u/c for defects per varying/fixed exposure. Investigate special causes. Keep specification and control limits distinct. |
| Capability or prediction | Check process stability, distribution and meaningful specification limits before Cp/Cpk. Use Pp/Ppk for overall variation. Validate regression against held-out data and investigate confounding. Correlation alone cannot establish a cause. |

## Choosing, testing and sustaining improvements

| Situation | Method and practical output |
|---|---|
| Generate options | Brainwriting, brainstorming, SCAMPER, benchmarking and TRIZ surface alternatives. Use nominal group ranking or multivoting to narrow candidates. |
| Organize complex choices | The seven management tools are affinity diagrams, interrelationship diagrams, tree diagrams, matrix diagrams, matrix data analysis, process decision program charts and arrow diagrams. Group themes, map drivers, break down goals, compare relationships, analyze data, plan contingencies and sequence work respectively. |
| Choose a pilot | Impact/effort, PICK chart, Pugh comparison or weighted decision matrix ranks feasible alternatives. Check weight sensitivity. Exclude options that violate hard constraints. |
| Learn quickly | PDCA or PDSA tests a small prediction. A Kaizen event brings affected roles together around a bounded issue. A3 records evidence, alternatives and follow-through on one page. |
| Several interacting inputs | Use designed experiments, factorial or fractional factorial designs with blocking, randomization and replication when safe. For A/B tests predefine outcome, guardrails, sample size and stopping rule. Account for seasonality and shared suppliers. |
| Prevent errors | Poka-yoke validates required inputs at the source. Jidoka stops only the affected operation. Andon makes the exception visible with evidence, owner and recovery action. |
| Disorganized workspace | 5S sorts, sets in order, shines, standardizes and sustains. Add safety for 6S. Preserve required evidence and retention rules. Use visual management and red tags for exceptions. |
| Inconsistent execution | Standard work documents sequence, expected time, WIP, exceptions and examples. Use job instruction, skills matrices, checklists and teach-back. SDCA stabilizes the new standard before the next experiment. |
| Changes fade | Control plan, layered process audits, daily huddles, Kamishibai checks and leader standard work assign follow-through. Use a reaction plan with threshold, containment, escalation, recovery and retest. |
| Spread learning | Hansei reflection and after-action reviews capture gaps. Use suggestion systems, quality circles and Yokoten to share verified improvements where assumptions match. Retire redundant checks after evidence confirms safety. |

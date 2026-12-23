---
name: kaizen-dmaic
description: Apply Kaizen, Lean Six Sigma and DMAIC to process improvement, operational audits, recurring defects, slow handoffs, cost or capacity problems and automation reliability. Use for root cause analysis, waste reduction, conversion improvement and verifying sustained gains. Skip routine execution with no improvement question.
---

# Kaizen and DMAIC

## Starting a session

- If the user invokes `$kaizen-dmaic` alone, or asks for guidance without a topic, offer **Quick Kaizen**, **Full DMAIC**, **Choose a phase**, **Help me choose**, **Visual guide**, and **Skip guide**. Use native choice controls when available and permitted, otherwise a numbered list. Accept a number, label or a free-form problem. Wait for the choice. For Choose a phase, offer Define, Measure, Analyze, Improve and Control with a short purpose for each.
- For a concrete prompt or an ongoing task, start the requested work immediately. Skip the menu even if the prompt includes a method name. If the user explicitly asks for coaching, begin at the relevant step. Never open the menu when this skill is used implicitly.
- For Visual guide or an explicit request for cards, open the bundled [guide](guide.html) relative to this skill in the default browser when possible, or provide a clickable absolute file link. Explain that the user can copy the resulting prompt into Codex. Wait for their prompt.
- In guided mode ask one relevant question at a time, using answers and available evidence. For Quick Kaizen ask which step is frustrating, then propose a small PDCA experiment. For Help me choose, ask about the symptom and recommend a method. For full DMAIC summarize each phase before moving on. For one phase, deliver just that phase’s result.
- Accept skip, back, change phase or a direct instruction at any point. Skip guide switches to direct work with known context. If no task is known, invite a plain-language prompt and stop. For a skipped field mark missing evidence unknown and continue where possible.

## Method

Choose the smallest method that can distinguish competing explanations. Use PDCA for a small reversible change, DMAIC for recurring or consequential losses, and DMADV for a new process with no usable baseline. A quick fix can contain a defect while investigation continues. Keep unrelated work moving.

1. **Define.** Identify who needs what by when. Bound the process, unit of work, defect, outcome, constraints and owner. State the business impact of doing nothing. Preserve the user's exact authority and risk limits.
2. **Measure.** Trace a real affected case and a comparable success through source records. Check missing events, timestamps, revisions, retries, duplicate IDs and observation windows. Define the numerator, denominator, cohort, exclusions and baseline. Label unknowns. Prefer elapsed time, customer effort, first-pass quality, realized net and cost per successful outcome over activity counts.
3. **Analyze.** Rank losses by consequence and frequency separately. Check the bottleneck. Use Five Whys with evidence for each link, branching where needed. Stop at a testable cause or missing evidence. Look for a counterexample. Separate the cause of failure from why detection failed.
4. **Improve.** Compare removing, simplifying and automating the step. Estimate gain, effort and downside. Test a reversible change using a failed case, normal case and boundary case. Set a success threshold, safety measures and rollback trigger before rollout. Use read-only replay or synthetic fixtures for external effects. Act within existing authorization. Never replay live sends, charges or commitments as tests.
5. **Control.** Verify the actual outcome downstream. Record the standard, owner, measurement source, review window and response to drift. Keep, adjust or reverse the change based on comparable results. A passing test verifies behavior. Sustained business improvement needs follow-up evidence.

Read [the toolbox](references/toolbox.md) by symptom for selection, application and pitfalls. Use [the field guide](references/field-guide.md) for a compact A3, pilot design, control plan and worked examples. For an ordered funnel use [the calculator](scripts/funnel.py) with one mature cohort and nested counts. Never use current queue sizes as funnel counts.

Report the decision first, then evidence, changes, validation and remaining uncertainty. Distinguish proposed, implemented, deployed and observed results. Use ordinary language. Avoid process paperwork for simple tasks.

<img src="https://raw.githubusercontent.com/jjwprotozoa/kaizen-dmaic/main/kaizen-dmaic/assets/kaizen-icon.png" alt="Kaizen &amp; DMAIC icon" width="80">

# Kaizen & DMAIC
A process-improvement skill for Codex. Give it a recurring problem, such as “customers keep asking for updates even though we reply within a day.” It helps you decide what to measure, investigate possible causes, and test a change.

[Install the skill](#install-for-codex) · [Use the interactive guide](#start-in-codex) · [Skip straight to a prompt](#skip-the-guide)

**Kaizen** means continuous improvement. The people doing the work look for small changes they can try and learn from. A support team might add a “next update due” line to its replies for one week and count how often customers still need to chase.

**DMAIC** is a five-step method for improving an existing process. It’s useful when a problem keeps coming back and the cause is unclear.

## Kaizen tools for everyday improvement

Imagine a support team whose customers keep asking when they’ll hear back. Pick the tool that fits what the team needs to learn.

| Tool | How the team could use it |
| --- | --- |
| Gemba walk (observe the work) | Sit with an agent as they handle a ticket. Watch where they look for the promised follow-up date. |
| 5S (organize the workspace) | Remove obsolete reply templates, give current ones clear names, and assign someone to keep them current. |
| Plan–Do–Check–Act (PDCA) | Predict that adding a next-update date will reduce repeat inquiries. Try it in one queue, check inquiries per ticket and handling time, then keep, adjust, or drop the change. |
| Standard work | If the trial helps, add the wording and an example to the team’s reply guide so the next agent can repeat it. |

## DMAIC tools by phase

Follow one example through all five phases. Customers wait days for replacement orders even though packing takes minutes. Some tools serve more than one phase. Choose the one that answers the question in front of you.

### 1. Define — What problem are we solving?

- **Voice of the Customer** — Read complaints to learn whether customers care most about approval time, dispatch time, or delivery time.
- **Project charter** — If dispatch is the concern, agree with the team where the clock starts and stops, who owns the work, and which orders to include.
- **SIPOC map** — Sketch suppliers, inputs, process, outputs, and customers on one page. Show who supplies the approval and who needs it to release the order.

### 2. Measure — Where does the time go?

- **Check sheet** — For each order, record when the request arrived, when approval came through, and when the parcel shipped. Flag missing timestamps.
- **Swimlane map** — Trace an order across support, approvals, and packing. Give each team a lane so handoffs and returns are visible.
- **Value stream map** — Add working and waiting times to the steps. Compare minutes spent packing with hours spent waiting for release.

### 3. Analyze — What explains the delay?

- **Pareto chart** — Group delays by step and rank them by total hours lost. Use the biggest contributor as a starting point for investigation.
- **Fishbone diagram** — Lay out possible causes of approval delays, such as missing details, staffing gaps, or a daily cutoff. Identify evidence that could rule each one out.
- **Five Whys** — Trace one late order backward. If the first answer is “it missed approval,” check the cutoff and submission records, then compare with an order that shipped on time.

### 4. Improve — Which change is worth testing?

- **Impact–effort matrix** — If the cutoff causes the delay, compare adding a second approval round with shifting the existing round. Estimate hours saved and staff time required.
- **Pilot using PDCA** — Try the preferred schedule with one team. Agree in advance on the dispatch-time improvement needed to keep it and the error threshold that would trigger rollback.
- **Poka-yoke (error-proofing)** — If missing information causes the delay, test a form that flags an incomplete request while the agent can still correct it.

### 5. Control — How will we know the improvement lasts?

- **Run chart** — Plot median dispatch time each week and mark when the pilot started. Look for a sustained shift across busy and quiet weeks.
- **Standard work** — Document the approval schedule, who covers absences, and how packing learns an order is ready.
- **Control plan** — Name the person who reviews dispatch times and approval errors, how often they check, and what they do if either measure crosses its agreed threshold.

Explore the [full toolbox by symptom](kaizen-dmaic/references/toolbox.md) for other situations, including capacity limits, inconsistent decisions, and recurring defects. The [field guide](kaizen-dmaic/references/field-guide.md) has a one-page investigation template and three worked examples.


## Install for Codex

From your project folder, run this command with Node.js 18 or later and npm installed.

```sh
npx kaizen-dmaic
```

It installs the skill in `.agents/skills/kaizen-dmaic/`. Add `--personal` to the command to install under `~/.agents/skills/` for use across projects. An existing installation is preserved.

Open Codex and invoke `$kaizen-dmaic`. If you prefer a manual installation, copy the repository’s `kaizen-dmaic/` directory into either skills folder.

For eligible managed ChatGPT workspaces, see OpenAI's skill upload and sharing instructions below.

**Upgrading from 1.0.0?** Move your existing `kaizen-dmaic` folder outside the skills directory as a backup, then run `npx kaizen-dmaic@1.1.0` with the same installation option. The installer preserves existing folders, so running it over an older copy will stop before installing the guide.

## Start in Codex

**In chat**, type `$kaizen-dmaic` on its own. Choose Quick Kaizen for a small experiment, Full DMAIC for a recurring issue, or a single phase. Choose **Help me choose** if you only know the symptom. Codex asks one question at a time. You can go back, change phases, or say “skip guide” and describe the task.

**For interactive cards**, type this in Codex.

```text
$kaizen-dmaic visual guide
```

1. Open the local guide in your browser. You can also open `guide.html` directly in the installed `kaizen-dmaic` folder.
2. Pick a card such as **Analyze causes**. Describe what’s happening and add any evidence or success criteria you have.
3. Select **Copy prompt**, then paste it into Codex and send it. The page works offline and keeps your answers in the browser until you copy them.

## Skip the guide

Put your request on the same line as the skill name to start directly.

```text
$kaizen-dmaic Compare approval times before and after the schedule change. Check whether errors increased.
```

In the browser, **Skip guide · Write my own prompt** lets you compose a request without choosing a card.

## Try it with synthetic data
> Use $kaizen-dmaic to diagnose this fictional help desk funnel: 100 requests received, 80 triaged, 60 assigned, and 45 resolved within two days. All are from the same mature cohort. Identify the largest loss, distinguish the observation from possible causes, and propose one reversible pilot with a measurable success threshold and a rollback trigger. Do not make changes or contact anyone.

From the repository root, the optional offline calculator can be run with Python 3:

    python3 kaizen-dmaic/scripts/funnel.py received=100 triaged=80 assigned=60 resolved=45

**Reading the result:** 45 of 100 requests reached resolution within two days. The first two transitions tie for the largest drop by count (20 each). Before changing triage, compare requests that moved forward with those that stalled to see what differed.

The script uses only Python's standard library and makes no network requests. The example uses synthetic data. Keep scripts and both reference files alongside SKILL.md.

## Official OpenAI guides
- Build and install skills: https://learn.chatgpt.com/docs/build-skills
- Upload or share a skill in an eligible ChatGPT workspace: https://help.openai.com/en/articles/20001066-skills-in-chatgpt

## License

[MIT](LICENSE)

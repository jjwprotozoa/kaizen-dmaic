# Kaizen & DMAIC
A process-improvement skill for Codex. Give it a recurring problem, such as “customers keep asking for updates even though we reply within a day.” It helps you decide what to measure, investigate possible causes, and test a change.

**Kaizen** means continuous improvement. The people doing the work look for small changes they can try and learn from. A support team might add a “next update due” line to its replies for one week and count how often customers still need to chase.

**DMAIC** is a five-step method for improving an existing process. It’s useful when a problem keeps coming back and the cause is unclear.

### What DMAIC looks like

Suppose customers wait days for a replacement even though packing takes minutes. Here’s how the skill could help.

| Step | What you’d do |
| --- | --- |
| **Define** | Agree on the outcome the customer cares about. Here, measure time from replacement request to dispatch. |
| **Measure** | Trace recent orders. Record time spent waiting for approval, waiting for packing, and being packed. |
| **Analyze** | Compare slow orders with quick ones. Do delays cluster around a once-daily approval cutoff? |
| **Improve** | If the cutoff explains the delay, try a second approval round for one team. Track dispatch time and incorrect approvals. |
| **Control** | Assign someone to review both measures weekly and agree on when to adjust or reverse the change. |

### Which tool would I use?

| When you see this | Try this tool | Example |
| --- | --- | --- |
| A ticket bounces between teams | Swimlane map | Draw one lane per team and trace a ticket. Mark where it returns to a previous owner. |
| A short task takes days | Value stream map | Split a replacement order’s journey into waiting and working time. Look for the longest queue. |
| There are too many complaints to investigate at once | Pareto chart | Group complaints by reason and rank them by count. Rank by cost as well to spot rarer, expensive failures. |
| People disagree about the cause | Fishbone diagram | List possible reasons for late dispatch under staffing, process, and systems. Pick a record that could test each explanation. |
| The same error keeps returning | Five Whys | Trace a missing address back through the handoff. Check at each step whether it was collected, saved, and visible to dispatch. |
| You have an idea for a small fix | Plan–Do–Check–Act (PDCA) | Try the update reminder in one queue. Compare repeat inquiries per ticket and handling time before deciding whether to keep it. |
| You need to know whether a fix lasts | Run chart | Plot weekly dispatch time, mark the pilot date, and watch what happens when order volume rises again. |

Explore the [full toolbox by symptom](kaizen-dmaic/references/toolbox.md) for other situations, including capacity limits, inconsistent decisions, and recurring defects. The [field guide](kaizen-dmaic/references/field-guide.md) has a one-page investigation template and three worked examples.


## Install for Codex
1. Clone this repository with `git clone https://github.com/jjwprotozoa/kaizen-dmaic.git`, then run `cd kaizen-dmaic`.
2. Put it in `~/.agents/skills/` for personal use, or in `.agents/skills/` at the root of a shared repository for that project. For a personal install on macOS or Linux:

       mkdir -p ~/.agents/skills
       cp -R kaizen-dmaic ~/.agents/skills/

3. Open Codex and pick the skill with `$kaizen-dmaic`. If it is not listed, restart Codex. On a supported ChatGPT desktop surface, select the installed skill from the skill picker.

For eligible managed ChatGPT workspaces, see OpenAI's skill upload and sharing instructions below.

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

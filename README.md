# Kaizen & DMAIC
A reusable skill for diagnosing process problems, testing a small change, and measuring whether the improvement lasts.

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

The script uses only Python's standard library and makes no network requests. The example uses synthetic data. Keep scripts and both reference files alongside SKILL.md.

## Official OpenAI guides
- Build and install skills: https://learn.chatgpt.com/docs/build-skills
- Upload or share a skill in an eligible ChatGPT workspace: https://help.openai.com/en/articles/20001066-skills-in-chatgpt

## License

[MIT](LICENSE)

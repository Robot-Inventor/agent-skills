# Roboin Agent Skills

My personal collection of Agent Skills.

- [arktype](skills/arktype/SKILL.md): The skill to use ArkType, a validation library for TypeScript.
- [deep-refactor](skills/deep-refactor/SKILL.md): The skill to thoroughly refactor the codebase in accordance with the principles of simple-engineering.
- [identify-search-maintenance](skills/identify-search-maintenance): The skill to identify web pages that are performing poorly in search results and require maintenance.
- [prove-it-diagnostics](skills/prove-it-diagnostics/SKILL.md): The skill to fix bugs and improve performance by proving the root cause through minimal reproduction code or benchmarks, rather than relying on speculation based solely on reading the code.
- [review-loop](skills/review-loop/SKILL.md): Thoroughly improve code quality by requesting a review from a sub-agent.
- [simple-engineering](skills/simple-engineering/SKILL.md): A skill outlining the fundamental principles to keep in mind when writing or editing code.
- [web-master](skills/web-master/SKILL.md): A skill outlining the fundamental principles to keep in mind when writing or editing web-related code.

## Installation

```bash
# Install all skills
npx skills add Robot-Inventor/agent-skills

# Install a specific skill
npx skills add Robot-Inventor/agent-skills --skill <skill-name>
```

## Plugins

```bash
# Codex
codex plugin marketplace add Robot-Inventor/agent-skills
codex plugin add agent-skills@robot-inventor

# OpenCode
opencode plugin @robot-inventor/agent-skills --global
```

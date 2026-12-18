---
status: accepted
date: 2026-12-15
decision-makers:
  - Gustavo Soares
  - Vitor George
---

# ADR-010: Use of LLMs in Atlas

## Decision Outcome

LLMs may assist with code, documentation and tests, with a human in the loop for every change.

Before a change is accepted, a person:

- reads and understands it;
- tests it, including keyboard and screen reader use;
- runs automated accessibility checks, knowing they miss things;
- compares it with the Figma design;
- confirms the quality and takes responsibility.

| Concern | Rule |
| --- | --- |
| Transparency | Disclose significant LLM assistance in pull requests |
| Accountability | The person who submits the change answers for it |
| Licensing | Check origin and compatibility; no copied code without credit |
| Accuracy | Output is unverified until tested |
| Inclusion | Review language and interaction, with disabled users when possible |
| Privacy and security | Never send secrets or personal data to a model |
| Cost | Contributing stays possible without paid tools; weigh environmental cost |

### Consequences

- Good, because work progresses and community projects get better output.
- Bad, because it depends on reviewers. Automated review (`claude-review.yml`) does not replace them.

## Context and Problem Statement

LLMs can move the work forward but do not answer for the result. Many community projects are vibe coded and have accessibility and design problems. Atlas can be a reliable source for people and their AI tools.

## Considered Options

- No LLMs: avoids their risks; work likely stalls.
- LLMs with human review (chosen).
- LLMs without mandatory review: fastest; high accessibility, design and licensing risk.

## More Information

- MCP server: [#119](https://github.com/OSMBrasil/design-atlas/issues/119).
- [Codex style guide: machine assistance](https://doc.wikimedia.org/codex/main/style-guide/machine-assistance.html)
- [IBM Carbon MCP](https://carbondesignsystem.com/developing/carbon-mcp/overview/), a model for an Atlas MCP.
- Original discussion: [#83](https://github.com/OSMBrasil/design-atlas/issues/83).

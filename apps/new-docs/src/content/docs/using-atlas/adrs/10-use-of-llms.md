---
title: "ADR-10: Use of LLMs in Atlas"
---

> **Discussion:** this ADR is discussed in [issue #83](https://github.com/OSMBrasil/design-atlas/issues/83).

Dec 3, 2026

## Status and context

**Status:** Proposed, to be discussed.

Atlas currently has no developers or maintainers. LLMs could help move the work forward, but they do not replace people who answer for the result.

Across the community, many projects are being vibe coded, and they often end up with accessibility and design problems. Atlas can help by giving people and their AI tools a reliable source of components, tokens and accessibility guidance.

## Proposed decision

Allow LLMs to assist with code, documentation and tests, with a human in the loop for every change. We also propose creating an Atlas MCP server so AI tools can consult components, tokens, usage rules and accessibility requirements.

Before anything is accepted, a person must:

- [ ] Read and understand the change
- [ ] Test it, including keyboard use and screen reader behavior
- [ ] Run automated accessibility checks, knowing they do not catch everything
- [ ] Compare it with the design in Figma
- [ ] Confirm the quality is good enough and take responsibility for it

## Ethical considerations

| Concern | Proposed rule |
| --- | --- |
| Transparency | Disclose significant LLM assistance in pull requests |
| Accountability | The person who submits the change answers for it |
| Licensing and attribution | Check origin and license compatibility; do not accept copied code without credit |
| Accuracy | Treat output as unverified until tested |
| Bias and inclusion | Review language and interaction patterns, with disabled users when possible |
| Privacy and security | Never send secrets or personal data to a model |
| Community and cost | Keep contribution possible without paid tools; use models only where useful, given their environmental cost |

## Options, consequences and open questions

| Option | Main benefit | Main cost |
| --- | --- | --- |
| A. Do not use LLMs | Avoids their risks | Work likely stalls without developers |
| B. LLMs with human review and an Atlas MCP (proposed) | More progress; better output in community projects | Needs reviewers and MCP upkeep |
| C. LLMs without mandatory review | Fastest | High risk of accessibility, design and licensing problems |

Option B depends on having people to review, which we lack today. Until someone takes that role, LLM output should not be released. An MCP can improve generated interfaces, but it cannot guarantee accessibility.

- [ ] Who will review and test, and how do we recruit maintainers?
- [ ] What counts as good enough for release?
- [ ] What should the first version of the MCP expose?
- [ ] Who will maintain the MCP as components change?

## References

- [Codex style guide: machine assistance](https://doc.wikimedia.org/codex/main/style-guide/machine-assistance.html). It covers machine-assisted user experiences: keep the human at the center, be transparent about limits, match disclosure to risk, and label generated output. Atlas could adapt these principles.
- [IBM Carbon MCP](https://carbondesignsystem.com/developing/carbon-mcp/overview/). It gives AI clients current Carbon documentation, components, tokens, icons and code examples. It is a model for what an Atlas MCP could expose.

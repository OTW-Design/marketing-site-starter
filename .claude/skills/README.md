# Vendored Claude Code skills

These skill directories were copied from public GitHub repositories. Each retains its
upstream `SKILL.md` and supporting files; licences remain with their authors.

| Source repo | Path taken | Skills |
| --- | --- | --- |
| [anthropics/skills](https://github.com/anthropics/skills) | `skills/` | algorithmic-art, brand-guidelines, canvas-design, claude-api, doc-coauthoring, docx, frontend-design, internal-comms, mcp-builder, pdf, pptx, skill-creator, slack-gif-creator, theme-factory, web-artifacts-builder, webapp-testing, xlsx |
| [julianoczkowski/designer-skills](https://github.com/julianoczkowski/designer-skills) | repo root | brief-to-tasks, design-brief, design-flow, design-review, design-tokens, frontend-design-designer\*, grill-me, information-architecture |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | `.claude/skills/` | banner-design, brand, design, design-system, slides, ui-styling, ui-ux-pro-max |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `.claude/skills/` | impeccable |
| [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | repo root | huashu-design |
| [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill) | `skills/` | brandkit, brutalist-skill, gpt-tasteskill, image-to-code-skill, imagegen-frontend-mobile, imagegen-frontend-web, minimalist-skill, output-skill, redesign-skill, soft-skill, stitch-skill, taste-skill, taste-skill-v1 |
| [microsoft/playwright](https://github.com/microsoft/playwright) | `.claude/skills/` | playwright-dev, playwright-devops, playwright-test-results, playwright-triage |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | `skills/` | animation-vocabulary, apple-design, emil-design-eng, find-animation-opportunities, improve-animations, pick-ui-library, prototype, review-animations |

\* `frontend-design` exists in both `anthropics/skills` and `designer-skills`. The
Anthropic one keeps the plain name; the designer-skills copy was renamed to
`frontend-design-designer` (its `SKILL.md` frontmatter `name` updated to match) so both
can be loaded.

To refresh a skill, re-clone the upstream repo and copy the folder back over. These
directories are excluded from ESLint via `eslint.config.mjs`.

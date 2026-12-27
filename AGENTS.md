---
published: false
---

# 前端变更

在本仓库新建或修改任何页面、文章、组件、模板、样式、页面脚本或影响呈现的配置与资源时，必须先使用 `$academic-frontend`。如果未自动载入，直接读取 [.agents/skills/academic-frontend/SKILL.md](.agents/skills/academic-frontend/SKILL.md)。动工前通读 [DESIGN.md](DESIGN.md) 和 [_sass/_tokens.scss](_sass/_tokens.scss)。

完成后必须运行 `npm run design:check`，打开真实渲染截图检查对齐、留白、视觉层级和移动适配。发现问题直接修复并重新构建、截图、复查，直至通过。不得只做静态检查或把检查任务交给用户。交付时报告检查范围、截图和遗留问题。未实际渲染或未看图时明确标注未验证。

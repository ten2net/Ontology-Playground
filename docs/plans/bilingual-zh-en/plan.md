# 中/英双语改造实施计划（Bilingual zh-CN / en）

**日期：** 2026-12-16

**状态：** 阶段 0–1 已实现（i18n 骨架 + 全 UI/任务内容双语，分支 `feature/i18n-skeleton`）；阶段 2（学习内容双语）与 2.5（投影层中文标签）待实现。

**范围：** 让 Ontology Playground 的**界面 UI**、**学习内容**与**周边文档**支持简体中文 / 英文双语切换，同时不破坏项目现有的强约束：RDF 源文件字节保真、无障碍（a11y）、深链 / 分享链接、静态零后端部署、embed 单文件自包含。

---

## 1. 背景与现状核查

对代码库的实际核查结论（用于校准工作量与风险）：

| 层面 | 现状 |
|------|------|
| i18n 基础设施 | **不存在**。无 `i18n`/`react-intl`/`lingui` 等依赖，无 `locales/` 词条目录，无语言切换入口 |
| UI 文案 | **全部硬编码英文**，散落在约 31 个含 JSX 文本组件中 |
| 学习内容 | `content/learn/` 下 **74 个 markdown 文件**（含 `_meta.md`），**无中文内容**（已确认无 CJK 字符） |
| 学习清单产物 | 构建期由 `scripts/compile-learn.ts` 编译为**单一** `public/learn.json`，运行时由 `src/components/LearnPage.tsx:28` 通过 `fetch` 加载 |
| 路由 | 客户端 hash 路由（`src/lib/router.ts`），已有 query 参数解析能力（如 `?category=…&source=…`） |
|  embed | `src/embed.tsx` 仅支持 `data-theme="dark"|"light"`，**无语言参数**；产物需保持单文件自包含 |
| 文档 | README 有 `README.md` / `README.zh-CN.md` / `README.ja.md` 三语，但 `docs/` 下指南基本只有英文 |
| 架构约束 | 完整 RDF 图 + 视觉投影双模型；源文件字节保真；8 MiB/语句数等资源上限；a11y 摘要文本受 `test:a11y` 覆盖 |

**结论：** 本项目不是"缺一点翻译"，而是需要从零搭建 i18n 体系 + 翻译全部 UI 文案 + 建立双语学习内容管线。技术复杂度中等，主要成本在文案/内容翻译与保持既有强约束不回归。

---

## 2. 目标与非目标

### 目标
- G1：界面提供中/英切换，语言持久化（localStorage）且可通过 URL 覆盖与分享。
- G2：所有用户可见 UI 文案、无障碍文本、错误提示支持两种语言。
- G3：Ontology School 课程内容（文章、测验、元数据）支持双语，按当前语言加载对应清单。
- G4：embed 组件接受 `lang` 参数并支持两种语言，保持单文件自包含（worker 内联不被破坏）。
- G5：建立词条完整性 / 回退 / 校验机制，缺失词条有明确回退与告警，不产生 `undefined` 或空白。
- G6：保持 RDF 字节保真、a11y、深链、静态部署与构建产物结构稳定。
- G7（D5 新增）：中文界面在视觉投影层把示例本体的实体标签显示为中文，导出与源文件不受影响。

### 非目标
- N1：**不翻译/修改 `catalogue/` 下的原始 RDF 源文件，任何导出都不得受界面语言影响**。源文件字节保真是硬约束；中文实体标签仅通过视觉投影层的显示映射实现（见 §3.5 / 阶段 2.5）。
- N2：不在本期新增第三种语言（日语 README 维持现状即可）。
- N3：不引入需要后端运行的翻译服务；全部为静态构建期/前端方案。
- N4：不改动 RDF 解析、校验的规则与资源上限（仅翻译其面向用户的提示文本）。

---

## 3. 总体设计

### 3.1 技术选型（D1 已确认 = 轻量自研 `useT`）
- 采用基于 React Context + JSON 词条的轻量自研 `useT()` hook，不引入新运行时依赖（插值、复数、回退由自研实现）。
- 理由：本项目为零后端静态站、依赖刻意精简（见 package.json），i18next 会增加体积；自研方案足以覆盖需求。
- 若未来需要 ICU / 复数规则 / 翻译管理等生态能力，可再评估迁移到 i18next。

### 3.2 语言标识与状态
- 语言代码统一为 `'en' | 'zh-CN'`（与现有 `README.zh-CN.md` 命名一致）。
- 新增 `src/i18n/` 模块：
  - `src/i18n/locales/en/*.json`、`src/i18n/locales/zh-CN/*.json`（按命名空间拆分：common / header / welcome / help / tour / designer / catalogue / graph / learn / quests / query / importExport / a11y / errors）。
  - `src/i18n/index.ts`：初始化、检测、切换、持久化、回退逻辑。
  - `src/i18n/useT.ts`：React hook（插值 `{name}`、复数 `count`、富文本插值）。
- 语言来源优先级：URL 参数 `?lang=` > `localStorage` > `navigator.language` 前缀匹配 > 默认 `en`。
- 写入 `localStorage` 并在切换语言时更新 URL 的 `lang` 参数，使当前页刷新/分享保持语言。

### 3.3 路由与分享
- 不引入 `/#/zh/...` 路径前缀（会改变现有路由解析与所有深链）；改用 query 参数 `?lang=zh-CN`，与 router 现有 query 解析方式一致，改动最小。
- 修改 `src/lib/router.ts` 的 `parseHash` / `routeToHash`：在 `Route` 中携带可选 `lang`，并保证 `routeToHash` 保留 `lang` 参数，使深链与分享链接保留语言。
- 分享功能（`src/lib/shareCodec.ts` / share 路由）需在编码数据中或 URL 中保留语言偏好，避免中文用户打开英文分享链接后语言丢失。

### 3.4 词条组织与回退
- 命名空间按功能拆分，避免单个巨型 JSON。
- 回退链：`zh-CN` → `en` → key 文本（并在开发环境 console.warn 缺失 key）。
- 提供校验脚本 `scripts/validate-i18n.ts`：比对 en / zh-CN 词条 key 集合、插值变量名一致性；接入 CI。

### 3.5 实体标签的投影层中文映射（D5）
- 目标：中文界面下，图中节点/边、Inspector、图例、语义摘要里显示的实体标签为中文；切回英文立即恢复原始英文标签。
- 实现要点：
  - 映射**只作用于显示层**：从视觉投影得到的 `Ontology` 对象在渲染前，按当前语言查表替换 `label` / `comment` 等显示字段；原始 RDF 文档、statement、字节流完全不参与。
  - 词条表按本体 ID 组织，例如 `src/i18n/locales/zh-CN/labels/<source>/<slug>.json`，key 为实体 IRI 或视觉 ID，value 为中文标签；未命中时回退原始英文标签。
  - 数据源优先级：仅对"Playground 内置/官方示例本体"提供人工审校映射；社区/外部本体默认无中文标签，显示原文。
  - 导出路径（`exportAsRdf` / 完整源下载 / derived 导出）必须读取未映射的原始数据，严禁把中文显示标签写回 RDF。增加专门测试断言"中文界面下导出的 RDF 与英文界面逐字节一致"。
  - 搜索 / 关系标签 / a11y 摘要：中文标签与英文标签都能命中搜索；a11y 摘要随界面语言显示对应标签。
- 风险边界：映射表可能随 catalogue 版本变化而失效；需提供生成/校验脚本，确保 key 仍存在于对应本体投影中，避免陈旧词条。

---

## 4. 分阶段实施

### 阶段 0：基础设施（先做，可独立验证）
1. 确认选型 D1。
2. 搭建 `src/i18n/` 骨架（Context、hook、语言检测/持久化/回退）。
3. 在 `src/main.tsx` / `src/App.tsx` 接入 Provider 与语言切换控件（建议放 Header）。
4. 迁移 `common` 命名空间（少量通用词：取消/确认/关闭/保存/加载…）作为样板。
5. 增加 `scripts/validate-i18n.ts` 与首个词条测试。
   - **验收：** 切换语言后样本文案变化；刷新保留；缺失词条可回退且有告警。

### 阶段 1：UI 文案抽取（工作量主体）
按优先级逐模块迁移（文本密度 / 用户可见度排序）：
1. `WelcomeModal` / `HelpModal` / `GuidedTour` / `Header`
2. `OntologyDesigner` 与 `src/components/designer/*`（操作、校验、错误、撤销/重做提示）
3. `GalleryModal` / `OntologyGraph` / `GraphLegend` / `LargeGraphControls` / `SemanticDepthSlider`
4. `ImportExportModal` / `FabricExportModal` / `NLBuilderModal`
5. `QueryPlayground` / `Quest` 相关 UI（`src/data/quests.ts`、`questGenerator.ts` 的题目/提示/徽章）
6. 错误与校验信息：`src/lib/ontologyValidation.ts`、`contentSafety.ts`、`api.ts` 中面向用户的文本（区别于内部日志）
7. 无障碍文本：`src/lib/graphA11y.ts` 与所有 `aria-label` / `aria-live` / `document.title` / 语义摘要模板
   - **验收：** 全站英文界面零硬编码用户文本（lint 规则或 grep 检查）；`npm run test:a11y` 在中/英两种语言下通过。

### 阶段 2：学习内容双语法（D2 = 按语言分目录）
1. 按决策组织内容：`content/learn/en/<course>/…` 与 `content/learn/zh-CN/<course>/…`，各自含 `_meta.md` 与文章；先将现有 74 个英文文件迁入 `content/learn/en/`。
2. 修改 `scripts/compile-learn.ts`：按语言分别输出 `public/learn.json`（en）与 `public/learn.zh-CN.json`（zh-CN），保持现有 quiz 块 / frontmatter / sanitize 管线不变。
3. 修改 `src/components/LearnPage.tsx:28`：按当前语言 fetch 对应清单（缓存切换），文章内链 / 测验 / 嵌入图引用保持正确。
4. 翻译 74 篇文章 + `_meta.md` + 测验题（含 `> 解析`），并走 `docs/ontology-school-review-workflow.md` 的人工审核。
   - **验收：** `npm run qa:tutorial-content` 对双语均通过；切换语言后课程/文章/测验全中文且嵌入图正常。

### 阶段 2.5：实体标签投影层中文化（D5，新增）
1. 为内置/官方示例本体建立中文标签映射表（`src/i18n/locales/zh-CN/labels/…`），人工审校。
2. 在视觉投影渲染前按当前语言替换显示标签；未命中回退英文；搜索与 a11y 摘要支持中英标签。
3. 与导出路径彻底隔离，增加"中英界面导出 RDF 逐字节一致"的回归测试。
4. 编写映射表 key 有效性校验脚本，防止 catalogue 版本变化后词条失效。
   - **验收：** 中文界面图示实体/关系标签为中文；切回英文恢复；导出 RDF 与英文界面完全一致；校验脚本通过。

### 阶段 3：embed 与周边
1. `src/embed.tsx` / `src/components/EmbedWidget.tsx` 增加 `data-lang` 属性，默认 `en`；embed 文案接入同一 i18n 模块。
2. 确认 embed 单文件 bundle 仍内联 RDF worker（避免跨域 worker），体积增长可控；更新 `docs/embed-guide.md`。
3. 文档：`README.zh-CN.md` 同步功能描述；`docs/` 指南按需要翻译或标注语言；`TODO.md` 记录进度。
4. 更新 `AGENTS.md` 的"Common Tasks"增加"添加新 UI 文案 / 新增语言"流程。
   - **验收：** embed 在外部页面以 `data-lang="zh-CN"` 渲染中文；`npm run build:embed` 通过。

### 阶段 4：质量与回归
1. 全量命令：`npm run lint`、`npm test`、`npm run test:a11y`、`npm run build`、`npm run test:performance`、`npm run qa:tutorial-content`、`npm run validate`。
2. 手动走查：首页 / 目录 / Designer / Learn / Quest / 导入导出 / 帮助 / 引导 / embed 的中英切换、深链、分享链接、刷新持久化。
3. RDF 回归：确认双语改造未触碰源文件字节保真路径；`npm run validate` 通过。

---

## 5. 关键约束与风险

| 风险 | 说明 | 缓解 |
|------|------|------|
| RDF 字节保真被破坏（D5 重点风险） | 中文实体标签映射若写回数据层会破坏硬约束（N1）；映射表 key 随本体版本变化失效 | 映射只作用于显示层、导出读取未映射原始数据；加"中英导出逐字节一致"测试与 key 有效性校验；不翻译 catalogue RDF |
| a11y 回归 | 新增/翻译的 aria-label 与对比度文本可能影响 `test:a11y` | 词条纳入 a11y 测试；中英双语均跑 themeContrast 测试 |
| 学习清单产物结构变化 | `learn.json` 改为按语言多文件，QuizCompile 等测试与 embed 引用需同步 | 保留 en 文件名兼容，新增 zh-CN 文件；更新相关测试 |
| embed 体积与 worker 内联 | i18n 词条增大单文件 bundle | 词条按需打包；验证 worker 仍内联、无跨域请求 |
| 硬编码文本遗漏 | 动态字符串、复数、富文本难抽取 | 词条校验脚本 + grep/lint 检查 + 人工走查 |
| 源码文件 size/性能预算 | 大规模图性能预算（Brick 用例）对主线程敏感 | i18n 初始化轻量，避免渲染期重复 work |

---

## 6. 决策点（已确认 2026-12-16）

- **D1（选型）= 轻量自研 `useT`**：React Context + JSON 词条，不引入新运行时依赖；覆盖插值、复数、回退即可。
- **D2（学习内容组织）= 按语言分目录**：`content/learn/en/…` 与 `content/learn/zh-CN/…`，各自含 `_meta.md` 与文章。
- **D3（翻译执行）= 机器翻译 + 人工审校**：先机器翻译产出初稿，再按 `docs/ontology-school-review-workflow.md` 走人工审校；学习内容必须审校。
- **D4（默认语言）= 按浏览器语言自动切换**：默认 `en`，`navigator.language` 为 `zh` 时自动切到 `zh-CN`，可手动覆盖并持久化，不设首次弹窗。
- **D5（本体实体标签）= 投影层中文化**：中文界面在**视觉投影层**把示例本体的实体标签显示为中文；**导出始终走完整原始 RDF 图，不修改 catalogue 源文件**。该决定使 N1 的表述细化为"不改动源文件与导出"，并新增下文的标签映射工作项（§3.5 / 阶段 2.5）。

---

## 7. 验收清单（Definition of Done）

- [ ] 中/英切换可用，持久化且深链/分享保留语言
- [ ] UI 无硬编码用户可见英文文本（除本体数据/专有名词）
- [ ] 无障碍文本双语覆盖，`test:a11y` 双语通过
- [ ] 学习内容双语可按语言加载，测验可用，人工审核完成
- [ ] 中文界面示例本体实体/关系标签为中文，切回英文恢复原文（D5）
- [ ] 中英界面下导出的 RDF 逐字节一致（D5 隔离验证）
- [ ] embed 支持 `data-lang` 且保持单文件自包含
- [ ] `scripts/validate-i18n.ts` 纳入 CI，无缺失/不一致词条
- [ ] `npm run lint`、`npm test`、`npm run build`、`npm run test:performance`、`npm run qa:tutorial-content`、`npm run validate` 全部通过
- [ ] RDF 字节保真路径无回归（未改动 catalogue RDF 与导出逻辑）
- [ ] README / docs / AGENTS.md / TODO.md 同步更新

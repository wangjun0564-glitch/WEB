# LJT-001 v0.3 独立验收测试报告（独立会话，只读）

被测版本：`cd639cd LJT-001 v0.3: 6-language i18n with Arabic RTL, mailto form, fix v0.2 independent test findings`；`git status --short` 为空（工作区干净）。全程未改仓库文件、未提交/推送、未安装依赖、未注册/付款/启用托管。临时预览 `python -m http.server 8765 --bind 127.0.0.1`（已停止）、测试脚本与截图均写入 `C:/Users/42198/AppData/Local/Temp`（下称 `%TEMP%`），浏览器会话已关闭，最终 `git status --short` 仍为空。

---

## 逐项结论

### 1. 默认英文、6 语切换器、375px 可见可点、可扩展框架 — 通过
- **证据**：干净 localStorage 打开 `index.html` → `lang=en, dir=ltr, storage=null, title=BlueJet International Trade — Melamine Board Flat-Pack Cabinets, Huzhou, China`；`#lang-select option` = `["en","zh","es","fr","ar","ru"]`。42 组合 375px 下选择器矩形均在视口内（如 `x=205,y=15,w=80,h=36,right=285`；阿语 `x=92,right=172`），`selectOption` 全部成功切换；`headerH` 恒为 67px。
- **扩展性**：`assets/js/i18n.js:13-25` 采用 `languages`（`code/native/dir/enabled/reviewState/reviewRequired`）+ `strings[code]` 字典，`assets/js/main.js:59-65` 的 `t()` 缺键回落英文，`main.js:134-142` 动态生成切换器；新增语言只需在此两处加项，无需改 7 个 HTML。
- **备注**：无。

### 2. 7 页 × 6 语 = 42 组合语言切换完整性 — 通过
- **证据**：`%TEMP%/ljt_audit_combos.js` → `ljt_audit_combos.out`（42 行）；`%TEMP%/ljt_audit_trans2.js` → `ljt_audit_trans2.out`（35 行非英文逐词边界残留扫描）。42/42：`htmlLang` 与目标一致、`htmlDir` 仅 ar 为 `rtl`、标题/H1/正文/导航/按钮/表单提示/页脚均切到目标语言。例：导航 `zh=[首页,产品,工厂与材料,联系询盘]`、`ar=[الرئيسية,المنتجات,المصنع والمواد,اتصل بنا]`、`ru=[Главная,Продукция,Завод и материалы,Контакты]`；页脚 `.footer-muted` 6 语全译；`?lang=` 残留英文正文扫描仅命中 `fr` 的 `Contact`（法语同形词）；未解析占位符 `{price}/{company}` 与乱码 `U+FFFD` 均为 0。
- **备注**：`es/fr/ar/ru` 页头品牌副标题 `International Trade Co., Ltd.` 未本地化（仅 `zh` 有映射），属公司专名保留范围，见 F-01。

### 3. 刷新保持、`?lang=` 覆盖、离线可用、无外网请求/控制台错误 — 通过
- **证据**：`%TEMP%/ljt_audit_persist.js` → `ljt_audit_persist.out`：`default-clean(en,null)` → `switch-zh` 写入 `localStorage['ljt-lang']=zh` 且 URL 同步 `?lang=zh` → `reload-zh` 保持 zh → `?lang=ar` 覆盖显示 `ar/rtl`（此时存储仍为 zh）→ 刷新仍 `ar/rtl`；`switch-en` 写 `en` + `?lang=en`。42 组合请求监听 `external=[]`、`consoleErrs=[]`、`pageErrs=[]`。`%TEMP%/ljt_audit_file.js` → `ljt_audit_file.out`：`file:///.../contact.html` 6 语依次切换均生效，`storage` 可读、`?lang=` 同步，`external=[]`、0 错误。
- **备注**：边界场景见 F-02（直接打开分享型 `?lang=ar` 后点击导航会回落到存储语言）。

### 4. 阿语 RTL 布局与 7 页 375px 无溢出 — 通过
- **证据**：42/42 组合 `scrollWidth=375, clientWidth=375, innerWidth=375`（含 7 页 ar）。Ar 下 `documentElement.dir=rtl, lang=ar`；`h1/lead` 计算 `text-align:start`，截图 `%TEMP%/ljt_ar_1440.png`、`%TEMP%/ljt_ar_375.png`、`%TEMP%/ljt_contact_ar_375.png`、`%TEMP%/ljt_products_ar_375.png` 目视确认导航镜像、按钮顺序、表单右对齐与右边界提示条正确；`%TEMP%/ljt_products_ar_table.png` 显示表头列序 RTL（Model 在最右），技术数值保持 LTR 可读（`style.css:986-987`）。
- **备注**：无横向溢出或遮挡。

### 5. 6 语 × 7 页 375px 无溢出与移动菜单 — 通过
- **证据**：`ljt_audit_combos.out` 42/42 `sw=cw=375`；每组合点击 `.nav-toggle` → `is-open=true, aria-expanded=true`，再次点击 → `false/false`，42/42 正常。

### 6. 6 语与英文同源、规格一致、合规禁项 — 通过
- **证据**：`%TEMP%/ljt_audit_specs.js` → `ljt_audit_specs.out` 对 `entryway/living/bedroom/products` × 6 语逐卡逐行核对：6 型号 `MF-SH01/MF-EC01/MF-TV01/MF-TV02/MF-WD01/MF-WD02` 及尺寸/板厚/箱数/RTA/特殊项与 `content.js`、需求单、`免漆板产品图册 草稿.pdf` 一致；每卡 4 个 `TBC` 字段与 `class="tbc"` 在 6 语完全一致，无本地化假数值。全文禁项扫描 `SABER|SONCAP|FSC|CARB|Form E|US CA|UK AU|NZ|wa.me|USD|$` 与货币+数字正则均 0 命中；WhatsApp 为 `<span class="wa-pill is-placeholder">` 无 `href`，邮箱 `ericyelee@gmail.com`。
- **备注**：无。

### 7. 译稿状态标注与人工校对清单 — 通过
- **证据**：`assets/js/i18n.js:17-23` 中 zh/es/fr/ar/ru 均 `reviewRequired: true` 且 `reviewState` 标注「AI 初译/待人工校对」，en 为 `reviewState:"canonical", reviewRequired:false`；`交付说明.md:85-101` 含「6 语多语言设计」与 6 条人工校对清单。

### 8. v0.2 单语基线（5 必抄模块、离线、首屏、0 错误）— 通过
- **证据**：`ljt_audit_file.out`：7 页 `file://` 均有 header/nav/6 语切换器/main/footer，`external=[]`、0 错误；`%TEMP%/ljt_en_1440.png` 目视确认 1440×900 首屏见定位句 H1（`y=133–283`）与 3 张采购路径卡标题（`y=726–748`，卡片下部自然滚出）。5 模块在 `index.html`（首屏+路径卡、客户三栏+40HQ 混装）、`products/entryway/living/bedroom.html`（3 系列 6 型号）、`factory.html`（6 步+实拍/花色/五金位+贸易能力表）、`contact.html`（邮箱+占位 WhatsApp+6 字段表单）均落地。

### 9. v0.2 四项缺陷复核 — 通过
- **证据**：
  1. `%TEMP%/ljt_audit_form.out`：`position:fixed` 元素在 375px 与 1440px 均为 `[]`；WhatsApp 仅在 `.header-tools` 内为占位胶囊，无遮挡。
  2. `.github/workflows/pages.yml:33-43` 仅 `cp *.html`、`cp -r assets`、`touch .nojekyll`、可选 `CNAME`，`upload-pages-artifact path: _site`；按等价命令在 `%TEMP%/ljt_stage_check` 模拟暂存，仅 12 个公开文件，无 `交付说明.md`、`项目状态卡.md`、`docs/` 与证据。
  3. 42 组合页脚扫描 `Ltd..` / `..` 均 0 命中；`main.js:184` 去除品牌尾部句点。
  4. `bedroom.html` 渲染文本 `hasHinged:false, rta:true`，`assets/js/*.js` 全文无 `Hinged-door` 或对应平开门译法。

### 10. 询盘入口与 6 语表单 — 通过
- **证据**：`%TEMP%/ljt_audit_form.js` → `ljt_audit_form.out`：`#inquiry-form` 6 个必填字段齐全；6 语空提交均产生 6 条本地化校验错误、`aria-invalid=6`、`form-result` 隐藏；填全后均显示明确「未发送」提示（如 ar `لم يُرسل استفسارك`、zh `您的询盘尚未发送`、fr `n'a PAS été envoyée`）并生成 `mailto:ericyelee@gmail.com?subject=...&body=...`；`decodeURIComponent` 后 6 字段完整、无乱码（正文按设计保持规范英文）。`?category=entryway|living|bedroom` 预选均生效。
- **备注**：无误发、无第三方表单服务、无假 WhatsApp 号。

### 11. 交付文档与部署配置 — 通过
- **证据**：`交付说明.md` 含 5 模块对照（75-83）、三态清单与替换点（109-132）、6 语设计与人工校对清单（85-101）、本地预览命令（36-73）、域名候选实查（134-148）、DNS 配置值（158-179）、HTTPS 与 Search Console 步骤（181-192）；`docs/evidence/domain-check.md` 为 RDAP 实查记录。`CNAME.sample` 保留不写死域名，无生效 `CNAME`；`.github/workflows/pages.yml`、`.nojekyll` 就位；`项目状态卡.md`、`docs/测试报告.md`、`docs/项目交付单.md` 与 `docs/evidence/`（28 项）齐备。
- **备注**：文档内工作区路径/分支/提交标识陈旧，见 F-03、F-04。

### 12. 文案一致性、错别字、断链、UI 遮挡与布局 — 通过（有低优先级扣分项）
- **证据**：18 个唯一 `href` 中 3 个带 `?category=` 查询的链接经预选测试均有效，其余相对页面/锚点全部存在，0 断链；42 组合无 `{price}/{company}` 残留、无 `U+FFFD` 乱码、无 HTML 实体泄漏；6 语字典扫描无未翻译长句或乱码；375px/1440px 无 `position:fixed` 遮挡。扣分项见 F-01~F-05。

---

## 发现问题（均为低严重级别，不阻断交付）

| 编号 | 级别 | 位置 `文件:行` | 复现步骤 | 期望 / 实际 |
|---|---|---|---|---|
| F-01 | 低 | `assets/js/i18n.js:17-23`；`assets/js/main.js:165` | 打开 `index.html?lang=es`（或 fr/ar/ru），查看页头品牌副标题 | 期望 5 语统一处理公司专名；实际仅 zh 译为「国际贸易有限公司」，es/fr/ar/ru 仍显示 `International Trade Co., Ltd.`（与 zh 不一致，属允许保留的专名） |
| F-02 | 低 | `assets/js/main.js:43-49,89-97,156-159,748-752` | 清空 localStorage → 打开 `index.html?lang=ar` → 点击导航「Products」 | 期望单语分享链接在站内跳转保持阿语；实际 `?lang=ar` 未写入 localStorage、导航链接不带 `?lang=`，跳转后回落 `en`（`products.html`）。通过切换器切换后再导航则保持正常 |
| F-03 | 低 | `交付说明.md:6,41-73`；`项目状态卡.md:3,9,12`；`docs/测试报告.md:5`；`docs/项目交付单.md:9,11` | 按交付说明的预览命令在当前 worktree 执行 | 期望文档路径/分支/提交与交付版本一致；实际仍写 `C:/Users/42198/orca/workspaces/WEB/ljt-web`、分支 `wangjun0564-glitch/ljt-web`、v0.2 `da07e31`、v0.3「未提交」及「8123 已启动」，与当前 `coffinfish` @ `cd639cd` 不符 |
| F-04 | 低 | `交付说明.md:83`；`项目状态卡.md:12`；`docs/测试报告.md:22` | 对比文案声明与页面/表单实际表现 | 期望一致；实际说明称页头胶囊显示 `WhatsApp · coming soon`，页面胶囊仅显示 `WhatsApp`（提示语在 `title` 属性，联系页为 `Coming soon`）；测试报告称「空提交 5 条提示」，实际为 6 个字段 6 条提示 |
| F-05 | 低 | `assets/css/style.css`（`.brand-text strong` 响应式定义）；375px 全 6 语 | 375px 打开任意页查看页头品牌 | 期望品牌名单行显示；实际 `BlueJet` 折为两行（`h=40px` 对 `16.8px` 字号），6 语均如此，无溢出或遮挡，仅轻微美观问题 |

---

## 总体结论

**可交付**。1~12 项实测全部通过：42 组合语言/RTL/无溢出/无外网请求/0 控制台错误、6 型号规格与 TBC 6 语同源一致、v0.2 四项缺陷确已修复、6 语表单校验与 mailto 均正常、部署与交付文档齐备。上述 F-01~F-05 为低优先级一致性/边界体验问题，建议 M02 在后续维护中酌情处理（尤其 F-02 分享型 `?lang=` 链接的站内导航延续性、F-03 文档路径刷新）；本轮无需阻断交付或强制复测。

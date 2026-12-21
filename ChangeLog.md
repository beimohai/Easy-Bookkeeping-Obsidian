# 更新日志 Changelog

## 未发布 Unreleased

* 修复批量修改转账、跨日移动、关联账目撤销和附件保存失败时的处理，完善存储转换回滚、CSV冲突提示和筛选范围校验。
* Fixed batch transfers, date changes, linked transaction undo and attachment cleanup. Improved migration rollback, CSV conflict reporting and filtered selection checks.

* 修复发布审查中的类型安全、无必要断言及字符串转义警告；查询参数使用明确类型，日期和预算快照不再依赖ES2022数组接口。
* AI、汇率与笔记嵌入使用窗口计时器；CSS使用渲染标记类替代`:has()`，通过选择器优先级替代`!important`，去除重复声明，保持设置分类及布局。
* Fixed review warnings for types, assertions, escapes, and window timers. Replaced relational CSS selectors and important declarations while preserving layout. Details: [review verification](docs/review-fixes-2026-10-25.md).

## 3.0.0（2026-10-25）

* 发布前真实Vault检查
  * 恢复备份及临时删除使用Vault可索引的`_bookkeeping-recovery`和`_bookkeeping-trash`目录，修复隐藏目录导致转换、恢复和删除撤销失败；旧隐藏恢复日志通过适配器保留原件并导入，冲突时停止写入。
  * 转换后的空目录检查实际磁盘内容后移入回收站，避免原生目录删除错误，不强制递归删除。
  * 修复AI开始按钮文字被图标覆盖；更新开发依赖，依赖审计无已知漏洞。
  * Fixed native Vault support-folder indexing, recovery and delete/undo; retained legacy hidden journals, trashed empty folders recoverably, restored the AI start label, and updated development dependencies.

* 默认基础体验与Beta分离
  * 以最新正式版2.0.11为基准还原六类基础设置的顺序与内容；新增功能集中到末尾“Beta功能”，总开关及单项开关默认关闭。
  * 仪表盘、记录操作、管理页和命令按开关显示；默认保留年度统计，启用后才显示周、月、季扩展。已保存账目、每日文件和财务扩展继续兼容，关闭不删除或转换数据。
  * AI回复改为Obsidian Markdown预览，支持段落、标题、列表、表格及原文切换；完善基于当前筛选汇总的分析提示词，明确口径、证据与数据限制。
  * Restored stable 2.0.11 basic settings and grouped new tools under default-off Beta switches. Menus, commands, and management pages follow individual switches without deleting existing data. Annual statistics remain the default. AI replies now use Markdown preview with a source toggle and evidence-focused prompts.

* 样式统一与回归修复（2026-10-25）
  * 统一账本管理与筛选月报面板的日期、文本和下拉控件宽度，优化窄窗口布局与长按钮换行；保存失败保留表单输入并回滚模板、汇率、目标与收藏等设置变更。
  * 对齐高级设置的输入区域；修复每日文件重复ID可能导致误改或误删、显式空ID无法修复及损坏备份导致恢复面板中断的问题。
  * 周期规则增加日期、周期和生成上限校验；异常规则不再中断整页，重复确认不会倒退下次生成日期。
  * 修复提醒天数大于预测天数时漏计到期待办；预算保存校验金额精度和分隔符，支持失败重试，历史预算快照不再覆盖全局基础预算。
  * 拆分账目编辑时的类型禁用状态与底层关联账目保护保持一致。
  * Unified management and advanced-setting form widths and responsive controls. Failed saves retain input and roll back settings changes. Fixed ambiguous daily-record updates/deletion, empty-ID repair, and null backup handling.
  * Validated recurring schedules, isolated invalid rules, and prevented stale confirmations from moving the next date backward. Fixed reminders beyond the forecast horizon, budget validation and persistence rollback, historical budget isolation, and split-entry type control consistency.

* 待办、规划与筛选月报（2026-10-23）
  * 将待报销、待退款、部分到账进度与未来现金流合并到“待办与预测”；支持可选仪表盘到期提醒，不后台通知、不自动记账。
  * 三点菜单新增“筛选与月报”：保存完整筛选条件，预览并生成当前筛选快照的月报，已有文件不覆盖。
  * 新增“预算与目标”：可选结余或超支结转、按月预算快照、手动储蓄目标进度；默认不启用结转。
  * 健康检查增加问题解释、建议及修复预览；缺失ID可确认补齐，写前校验并保留可恢复备份，冲突和疑似重复仍由用户核对。
  * 设置增加功能开关、预测来源和天数、分页数量、月报内容与目录、嵌入条数及问题显示上限；补齐12种语言，沿用现有设置分类。
  * 待办元数据兼容两种Markdown存储及CSV；收藏、目标与预算历史保存在data.json，关闭功能不删除数据。
  * Consolidated pending refunds, reimbursements, partial receipt progress, and cash-flow forecasts in Tasks and forecast, with optional dashboard due reminders and no background posting or notifications.
  * Added saved filter views and previewed report notes from the exact filtered snapshot, without overwriting existing notes.
  * Added optional budget rollover, monthly budget snapshots, and manually tracked savings goals. Rollover remains off by default.
  * Added human-readable diagnostics and repair previews. Missing IDs can be repaired with snapshot checks and recovery backups; conflicts and duplicates require manual review.
  * Added feature switches and configurable forecast sources, horizons, pagination, reports, embeds, and health limits with 12-language coverage. Both storage layouts and CSV retain pending-task metadata; settings-backed data remains in data.json.

* 高级记账与安全恢复（2026-10-22）
  * 账本管理与高级记账
    * 右上角三点菜单及通用设置新增账本管理入口，集中管理借贷、周期规则、模板、多币种、健康检查和恢复；记录级菜单提供退款、报销到账、拆分与UUID链接。
    * 借贷支持部分结算、到期和逾期提示，本金只影响账户余额；周期记账先预览再确认，保留月末和闰年锚点，按规则与日期防止本机重复生成。
    * 多币种保留原币金额、汇率及报价日期快照，报表统一使用本位币；支持离线手动汇率和主动获取Frankfurter参考汇率，不重算历史账目。
    * 退款和报销保留原支出、作为关联入账；拆分校验金额合计并保留首笔ID，周期来源标识仅保留在首笔，避免重复周期警告。
  * 存储、安全与Obsidian联动
    * 两种Markdown模式共用记录级增删改、撤销、批量修改和CSV逻辑；保留UUID、历史禁用字段、未知属性、正文和附件预览。
    * 存储转换和高级批量写入增加恢复日志、失败回滚与文件状态校验；支持中断恢复及安全撤销已完成操作，遇到外部修改不强制覆盖。
    * 新增只读健康检查、报告导出、索引重建和文件事件缓存失效；支持笔记中的bookkeeping代码块及不依赖路径的账目链接。
    * CSV保留账目ID和财务扩展，同内容不同ID不误合并，同ID冲突不静默覆盖；恢复备份、报告和失败副本不计入账目。
  * 分析、校验与界面修复
    * AI支持Chat Completions、Anthropic Messages及Gemini generateContent，可连接无密钥本地接口；仅发送当前筛选结果的汇总，发送前可预览数据并修改提示词。
    * 修复跨月历史账户余额、周范围与周起始日、年月选择、零金额CSV、金额精度、仅修改日期时的重复校验和备注标签边界。
    * 修复已有结算的原账目仍可修改类型、周期开关保存失败不回退、外币编辑汇率方向说明未更新及成功提示金额币种不一致等问题。
    * 统一账本管理和确认弹窗样式，补充设置说明与多语言词条；保护用户文本不被翻译，并修复独立设置窗口中的翻译与动态内容更新。
  * Ledger management and advanced bookkeeping
    * Added a central manager in the dashboard overflow menu and General settings for loans, schedules, templates, currencies, diagnostics, and recovery. Record menus expose refunds, reimbursements, splits, and UUID links.
    * Loans support partial settlement, due dates, and overdue status, with principal affecting balances only. Recurring entries require preview and confirmation, preserve month-end/leap-year anchors, and prevent repeated local occurrences.
    * Currency snapshots retain original amounts, rates, and quote dates while reports use the base currency. Rates can be maintained offline or explicitly fetched from Frankfurter; historical entries are never repriced.
    * Refunds and reimbursements remain linked inflows without reducing original expenses. Splits preserve totals and the first ID, keeping a recurring occurrence key on the first part only.
  * Storage, safety, and Obsidian integration
    * Unified record operations, undo, bulk updates, and CSV behavior across both Markdown layouts, preserving UUIDs, disabled and unknown properties, note bodies, and attachment previews.
    * Added recovery journals, rollback, and file-state checks for storage conversion and advanced batches. Interrupted operations and completed backups can be safely restored without force-overwriting external edits.
    * Added read-only health checks, exported reports, index rebuilding, event-driven cache invalidation, bookkeeping note blocks, and path-independent entry links.
    * CSV retains IDs and financial metadata without merging distinct IDs or silently overwriting conflicts. Recovery data, reports, and failure copies are excluded from transactions.
  * Analysis, validation, and interface fixes
    * AI supports Chat Completions, Anthropic Messages, and Gemini generateContent, including keyless local services. Preview and edit prompts before sending aggregates from the current filtered result only.
    * Fixed historical account balances, week boundaries/start days, year/month selection, zero-value CSV, amount precision, date-only duplicate checks, and note-tag parsing.
    * Prevented type changes on settled originals; restored recurring-toggle state after save failures, corrected rate-direction labels after currency changes, and aligned saved-amount notices with the base currency.
    * Aligned management and confirmation dialogs, expanded translated settings guidance, protected user text, and fixed localization of separate settings windows and dynamic content.

* UUID、存储切换与分析基础（2026-10-17）
  * UUID 与 Markdown 存储
    * 为新版账目写入稳定 UUID；每日文件中每笔账目保留独立 UUID，支持记录级编辑、删除与撤销。
    * 新增“一笔账目一个md文件 / 一天一个md文件”存储格式切换；先完整写入新格式，全部成功后才将旧文件移至系统回收站并回收空文件夹。
    * 旧版账目转换会生成新版 Properties 和 UUID，并在仓库内转换成功后清除原旧文件，避免重复统计；外部导入保留原文件。
  * 分析与自定义
    * 新增周、月、季、年周期统计；年度视图保留月度明细和可配置图表。
    * 新增OpenAI兼容API的本地AI账本分析配置与入口，从顶部三点菜单分析当前筛选账目的汇总数据。
  * UUID and Markdown storage
    * Current records receive stable UUIDs; every record in a daily file keeps its own UUID for record-level edit, delete, and undo.
    * Added a confirmed one-record-per-file / one-file-per-day migration that writes the target layout before moving old files to the system trash.
    * Legacy conversion creates current Properties and UUIDs, removes successfully converted in-vault source files to prevent double counting, and preserves external sources.
  * Analysis and customization
    * Added week, month, quarter, and year statistics; the yearly view retains monthly details and configurable charts.
    * Added local OpenAI-compatible AI-analysis configuration and entry point; only selected-period aggregates are sent.

## 历史版本

* [V2.0.11](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/releases/tag/2.0.11) 2026-09-14
  * 转账录入
    * 修复手机账目面板中账户字段已显示、但“转账”类型因账户条件被隐藏的界面矛盾。
    * 统一普通录入、全键盘连续记账、账目行内编辑和批量修改的转账可用条件：需启用类型和账户功能，并至少配置两个账户。
    * 条件未满足时，普通录入面板保留“转账（暂不可用）”并说明启用条件；新建账目不会再错误地以不可用的“转账”作为默认类型。
    * CSV 导入与底层 Markdown 写入也会拒绝不满足上述条件或缺少有效转入账户的转账，防止绕过界面限制写入无效数据。
    * 更新中英文 README，说明录入转账需要启用账户并配置至少两个账户。
  * Transfer entry
    * Fixed the inconsistent mobile editor state where the account field could be shown while the Transfer type was hidden by account requirements.
    * Unified transfer availability across standard entry, keyboard entry, inline transaction editing, and bulk editing: type and account features must be enabled and at least two accounts must be configured.
    * When unavailable, the standard editor keeps a disabled “Transfer (unavailable)” option with the requirement explained, and new transactions no longer default to an unavailable Transfer type.
    * CSV import and the Markdown write boundary now reject transfers that do not meet these requirements or lack a valid target account, preventing invalid data from bypassing the UI.
    * Updated both READMEs to explain that recording a transfer requires enabled accounts and at least two configured accounts.

* [V2.0.9](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/releases/tag/2.0.9) 2026-08-30
  * 手机版年度图表
    * 修复部分窄屏机型中年度图表管理底部“完成”按钮或配置页“保存”按钮溢出、无法操作的问题；管理列表改为独立滚动，底部操作按钮保持可见。
    * 配置年度图表的操作按钮在手机端改为等宽三列，并移除该配置页中的“隐藏图表”按钮；图表显示与隐藏仍可在年度图表管理页控制。
  * 审核兼容与发布信息
    * 输入事件改用 Obsidian 跨窗口安全的 `instanceOf(InputEvent)`，并移除无意义的类型断言、返回组件的 void 回调和多余的 `TFile` 强制断言，不改变原有业务逻辑。
    * 版本更新为 2.0.9，同步插件底部更新日期、Release notes、版本兼容表和新版市场介绍文案。
  * Mobile annual charts
    * Fixed narrow-screen layouts where the Manage Annual Charts “Done” button or chart-settings “Save” button could overflow and become unreachable. The chart list now scrolls independently while footer actions remain visible.
    * Changed annual-chart settings actions to three equal-width mobile columns and removed the Hide Chart action from that dialog. Chart visibility remains available in Manage Annual Charts.
  * Review compatibility and release metadata
    * Adopted Obsidian's cross-window-safe `instanceOf(InputEvent)` and removed unnecessary type assertions, a component-returning void callback, and a redundant `TFile` cast without changing plugin behavior.
    * Updated the version to 2.0.9 and synchronized the settings-footer date, release notes, compatibility map, and revised marketplace-description copy.

* [V2.0.8](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/releases/tag/2.0.8) 2026-08-24
  * 自定义录入字段
    * 新增内容型与分类型录入字段，可加入表单、全键盘连续记账、账目明细、搜索和筛选；内容型留空显示“无”，分类型留空使用默认值。
    * 分类型预设与内置分类同级，支持默认录入值、唯一编号、拖动排序、新增删除及恢复到字段创建时的初始预设。
    * 删除自定义字段时可选择仅删除配置，或同时清理历史 Markdown 属性，并统一删除按钮样式。
  * CSV、跨月筛选与交互
    * CSV 可选择附带完整录入字段配置；导入时可沿用当前配置，或经二次确认后启用附带配置并清理旧自定义属性。
    * 任意筛选结果超过 100 笔时自动分页，避免一次渲染大量行；全选覆盖全部筛选结果，汇总统计不受当前页限制。
    * 批量修改支持已启用的分类型录入字段；小型多选筛选的“清除筛选”会立即生效并收起面板。
    * Markdown 保留“记账插件”属性作为账目格式标记，不再自动写入无实际用途的“记账”标签；编辑旧账目时会同步清除该自动标签。
    * 手机端基础筛选选项面板改为跟随选择框，并避免滑动页面时误收起；手机输入框和选择框按控件高度与电脑端保持相同圆角比例。
    * 日历、标签和账户图表触发筛选时会同步条件但不强制展开筛选面板；再次点击同一条件即可取消，日历日期会显示为当天到当天。
    * 饼图和标签汇总改用当前账目明细的完整筛选结果；输入跨月日期范围时自动启用跨月筛选。
    * 搜索支持所有自定义字段并兼容中文输入法组合输入；筛选、选择和分页重绘时保持当前页面位置。
  * Custom entry fields
    * Added text and select entry fields across forms, keyboard entry, transaction details, search, and filters. Empty text fields display “None,” while empty select fields use their configured default.
    * Select presets now match built-in category presets with a default value, unique codes, drag sorting, add/remove actions, and restoration to the field's creation-time snapshot.
    * Custom-field deletion can keep historical Markdown properties or remove them after confirmation, with delete-button styling aligned to the rest of the plugin.
  * CSV, cross-month filters, and interaction
    * CSV files can carry the full entry-field configuration. Import can keep the current configuration or enable the attached configuration after destructive confirmation and old-property cleanup.
    * Any result set over 100 transactions now uses fixed pages instead of rendering every row at once. Select all covers the complete filtered result, and summary totals remain independent of the current page.
    * Bulk edit now supports enabled custom select fields, and clearing a compact multi-select filter applies immediately and collapses its panel.
    * Markdown keeps the “记账插件” property as the transaction-format marker and no longer writes the unused automatic “记账” tag. Editing older transactions removes that automatic tag.
    * Mobile basic-filter option panels now stay below their controls and remain open while the page is scrolled. Mobile input and select corner radii now scale with control height to match desktop proportions.
    * Calendar, tag, and account chart filters mirror their active values without forcing the filter panel open. Clicking the same value again clears it; calendar dates appear as a same-day range.
    * Pie charts and tag summaries now use the complete filtered transaction-detail result. Entering a date range outside the displayed month automatically enables cross-month filtering.
    * Search includes all custom fields, respects IME composition, and keeps the dashboard position stable across filter, selection, and pagination refreshes.

* [V2.0.7](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/releases/tag/2.0.7) 2026-08-18
  * 修复与审核兼容
    * 修复电脑端编辑账目中时间与日期文字起点不一致的问题，保持手机端及其他界面不变。
    * 移除 manifest 描述中的冗余产品名，改用 DOM helper，取消默认全局快捷键并移除快捷键命令名称中重复的插件名前缀，同时将弃用的警告按钮 API 更新为破坏性按钮 API。
    * 等价合并四处网格间距声明并移除重复样式，不改变现有布局；设置页底部版本号改为随 manifest 构建时自动同步，并同步更新日期、Release notes 和版本兼容表。
    * 保留账目目录枚举和自定义设置页 `display()`：前者涉及文件发现范围，后者需要重建设置页，无法保证行为与样式完全不变。
  * Fixes and review compatibility
    * Fixed mismatched desktop time/date text origins in the transaction editor while leaving mobile and other surfaces unchanged.
    * Removed the redundant product name from the manifest description, adopted DOM helpers, removed the default global hotkey and duplicate plugin-name prefixes from hotkey command labels, and replaced the deprecated warning-button API with the destructive-button API.
    * Consolidated four grid-gap declarations and removed a duplicate style without changing layout; made the settings-footer version follow the manifest automatically at build time, and synchronized its update date, release notes, and compatibility map.
    * Kept ledger-folder enumeration and the custom settings-tab `display()` implementation because changing either cannot guarantee identical file discovery, behavior, and styling.

* [V2.0.6](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/releases/tag/2.0.6) 2026-08-17
  * 录入与编辑体验
    * 录入字段排序扩展到日期、内容、金额、备注和附件，附件默认排在备注后，编辑面板按同一顺序展示并一次显示多个错误。
    * 新增纯数字内容和金额留空开关，优化桌面连续记账、附件和编辑面板提示文案与注释。
    * 未启用分类时默认使用 `未分类` 和编号 `0`，标签表头默认隐藏。
  * 仪表盘、标签与设置
    * 顶部默认把导出和导入 CSV 收入三点菜单，首页空态使用插件 Logo，图表空状态居中，底部留白避免返回顶部按钮遮挡。
    * 修复选择账目时列宽重置，选中和悬停时改为整行高亮，并收紧选择列和日期列；优化范围筛选分隔线及桌面趋势图与日历的底部对齐。
    * 统一电脑和手机端编辑面板的时间、日期字号、左对齐文字及左侧图标；隐藏无效的转入账户行，并将附件框扩展到输入栏宽度、提示限制为最多两行。
    * 拉开已输入文字和未输入占位文字的明暗差异，并使日历收支图例与首末日期框边缘对齐。
    * 标签汇总点击后只应用筛选、不自动展开筛选栏；标签批量管理支持新建标签、取消重命名和更醒目的保存勾选提示。
    * 全局快捷键并入 Obsidian 自带快捷键，开始记账默认 `Cmd/Ctrl+Shift+N`，收入/支出颜色和四类录入预设支持恢复默认。
  * 文档与存储
    * README 补充备注中 `#标签` 的解析规则，并说明关闭“把算式写入备注”后不再专门保留算式字段。
    * 更新插件市场简介、版本号、Release notes 和版本兼容表。
  * Entry and editing experience
    * Entry-field ordering now includes date, description, amount, notes, and attachments, with attachments defaulting after notes. The editor uses the same order and can show multiple validation errors.
    * Added numeric-only description and empty-amount toggles, and refined desktop continuous-entry, attachment, editor placeholder, and setting description text.
    * Disabled categories now default to `未分类` with code `0`, and the tag column is hidden by default.
  * Dashboard, tags, and settings
    * Export and CSV import are collapsed into the three-dot menu by default, the first-transaction empty state uses the plugin logo, chart empty states are centered, and dashboard bottom spacing avoids the floating back-to-top button.
    * Fixed column-width resets when selecting transactions, extended selected and hover highlighting across the full row, tightened the selection/date columns, and aligned range separators plus the desktop trend/calendar baselines.
    * Unified time/date sizing, left-aligned text, and leading icons across desktop and mobile editors; hid the irrelevant target-account row, matched attachment drop zones to input widths, and limited attachment hints to two lines.
    * Increased contrast between entered values and empty placeholders, and aligned the calendar legend edges with the first and last date cells.
    * Clicking tag summaries now applies the filter without opening the filter panel. Tag management supports creating tags, canceling rename mode, and a more visible save checkmark.
    * Global shortcuts now use Obsidian hotkeys, Start bookkeeping defaults to `Cmd/Ctrl+Shift+N`, and income/expense colors plus all four preset panels can be restored to defaults.
  * Documentation and storage
    * README now documents note `#tag` parsing and explains that disabling “write expressions to notes” stops keeping a dedicated expression property for newly saved transactions.
    * Updated the marketplace description, version files, release notes, and compatibility map.

* [V2.0.5](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/releases/tag/2.0.5) 2026-08-07
  * 审核 Warning 修复
    * 移除不必要的 TypeScript 断言，保留旧版连续记账配置迁移逻辑。
    * 收紧 YAML 与 Properties/frontmatter 的类型边界，不改变账目导入、编辑或保存行为。
    * 将设置页内部刷新调用改为 Obsidian 推荐的 `update()`，保持现有设置页 UI 不变。
  * Review warning fixes
    * Removed unnecessary TypeScript assertions while preserving legacy continuous-entry settings migration.
    * Tightened YAML and frontmatter type boundaries without changing transaction import, edit, or save behavior.
    * Switched internal settings-tab refresh calls to Obsidian's recommended `update()` while keeping the existing settings UI unchanged.

* [V2.0.4](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/releases/tag/2.0.4) 2026-08-07
  * 审核修复
    * 将最低 Obsidian 版本声明更新为 1.13.0，匹配当前使用的 Obsidian 1.13 API。
    * 保持原设置页和既有功能行为不变，仅处理必要发布元数据。
  * Review fix
    * Updated the declared minimum Obsidian version to 1.13.0 to match the Obsidian 1.13 APIs used by the plugin.
    * Preserved the existing settings page and runtime behavior; only required release metadata was changed.



* [V2.0.3](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/releases/tag/2.0.3) 2026-08-07
  * 审核修复与规范优化
    * 将 manifest 描述改为英文并使用审核器可识别的英文句点结尾。
    * 移除设置页重复插件名标题，并继续保持由 Obsidian 插件市场负责更新。
    * 为 Release 工作流加入 GitHub Artifact Attestations，便于验证 `main.js`、`manifest.json`、`styles.css` 的来源。
    * 优化部分审核 Warning：改用 Obsidian SVG/DOM helper、`messageEl`、`setDestructive()`、跨窗口安全类型判断，并清理不必要的空 catch、全角空格和正则转义。
  * Review fixes and compliance improvements
    * Replaced the manifest description with English text and ended it with an ASCII period recognized by the review tool.
    * Removed the duplicated plugin-name heading from settings and kept updates delegated to the Obsidian community plugin catalog.
    * Added GitHub Artifact Attestations to the Release workflow for `main.js`, `manifest.json`, and `styles.css`.
    * Reduced review warnings by using Obsidian SVG/DOM helpers, `messageEl`, `setDestructive()`, cross-window-safe type checks, and by cleaning up empty catches, irregular whitespace, and regex escapes.


* [V2.0.2](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/releases/tag/2.0.2) 2026-08-06
  * 发布规范与文档
    * 将插件版本同步到 2.0.2，并改用不带 `v` 的 GitHub tag。
    * 修复 Obsidian 插件市场审核指出的 manifest 描述、作者链接、最低版本和样式赋值问题。
    * Release 仅上传 `main.js`、`manifest.json`、`styles.css` 三个官方安装文件。
    * README 增加插件 Logo、修正中英文切换链接，并同步 GitHub Releases 与夸克网盘安装说明。
    * 去除插件内检查更新与自动下载更新功能，上传插件市场后交由 Obsidian 负责更新。
  * Release compliance and documentation
    * Updated the plugin version to 2.0.2 and switched GitHub tags to the non-`v` format.
    * Fixed manifest metadata, author URL, minimum app version, and style-assignment issues reported by the community plugin review.
    * Release assets now include only the three official installation files: `main.js`, `manifest.json`, and `styles.css`.
    * Added the plugin logo to the READMEs, fixed bilingual language-switch links, and synchronized GitHub Releases plus Quark Drive installation notes.
    * Removed the in-plugin update checker and automatic download updater; updates should be handled by Obsidian after community catalog publication.


* V2.0.0 2026-08-04
  * 插件化重构
    * 将原有 Templater 与 Dataview 模板项目重构为独立的 Obsidian 插件，不再依赖其他社区插件。
    * 每笔账目继续保存为独立 Markdown 文件，并保留稳定的账户、分类、算式和附件字段。
    * 新增从旧版 Markdown 模板账目迁移到新版 Properties 的转换工具。
  * 记账录入
    * 新增桌面版全键盘连续记账和手机版完整表单，并支持自动识别设备。
    * 账户、类型、必要性、分类和附件可独立启用、拖动排序和设置默认值。
    * 类型、必要性、分类和账户预设支持新增、删除、重命名、自定义唯一编号与排序。
    * 金额支持四则运算表达式，并严格校验负数、非法字符和超过两位小数的输入。
    * 新增可配置的桌面记账快捷键、全局快捷键、连续记账、重复内容校验和附件录入。
  * 仪表盘与图表
    * 新增月度收入、支出、结余与账目数量统计，以及分月年度汇总表格。
    * 新增收入、支出、结余和余额趋势图，可切换折线、面积和柱状样式。
    * 新增日历收支、分类与账户饼状图、标签汇总、预算进度和账户余额图表。
    * 图表支持添加、删除、隐藏、复制配置、拖动排序和半栏或通栏宽度。
    * 新增年度单列图表管理，并让统计卡片与所有图表同步使用当前筛选结果。
  * 账目明细与筛选
    * 表头支持重命名、显示、排序、行内编辑权限、拖动列宽和恢复默认列宽。
    * 新增日期主排序锁和同日次级排序，并正确处理带正负号的金额排序。
    * 新增类型、必要性、分类、账户和标签联动多选，以及关键词、金额、日期和跨月筛选。
    * 新增行内编辑、标签交互、批量修改、批量删除和底部返回顶部按钮。
    * 上下横向滚动条常驻显示并与表格同步，选择列固定在最左侧。
  * 账户、预算、标签与附件
    * 新增多账户、账户编号和排序、转账、逐月月初余额校准与自动结转。
    * 新增总预算、分类预算及专用预算编辑界面。
    * 新增标签重命名、删除、批量管理和相关账目处理。
    * 新增小票与发票附件拖放、手机文件选择、自动命名、Markdown 预览和编辑面板预览。
  * 数据与文件
    * 新增 CSV 导入、字段转换确认、失败行原因和百分比进度。
    * 新增可配置范围、文件名与位置的 CSV 导出；桌面端可保存到仓库外目录。
    * 新增仓库内与外部文件夹两种旧账转换方式、重复账目跳过和算式迁移。
    * 新增二次删除确认、0—15 秒撤销删除和标签批量文件更新。
  * 界面、格式与本地化
    * 新增收入与支出颜色、货币符号、三种金额分位方式、多种年月与日期格式、12/24 小时制和任意每周起始日。
    * 新增简体中文、繁体中文、英语、法语、俄语、西班牙语、阿拉伯语、日语、韩语、德语、葡萄牙语和波斯语界面。
    * 重做桌面、手机和平板响应式布局，改进触控拖动、输入框、按钮、对齐、安全区和横向滚动体验。
    * 修复打开仪表盘或设置交互时页面跳动、删除状态残留、空结果表头消失及多个移动端控件错位问题。
    * 修复手机端颜色选择框被设置布局拉伸为椭圆的问题。
    * 新增页面保持模式、返回顶部按钮、社区支持面板、版本信息和 GitHub Release 安装说明。
  * Plugin architecture
    * Rebuilt the original Templater and Dataview template project as a standalone Obsidian plugin with no community-plugin dependency.
    * Preserved one Markdown file per transaction with stable account, category, expression, and attachment properties.
    * Added migration from legacy template-based Markdown transactions to the new Properties format.
  * Transaction entry
    * Added keyboard-only continuous desktop entry, a complete mobile form, and automatic device detection.
    * Made account, type, necessity, category, and attachment fields independently configurable and sortable.
    * Added creation, deletion, renaming, unique custom codes, ordering, and defaults for type, necessity, category, and account presets.
    * Added arithmetic amount expressions with strict validation for signs, invalid characters, and values exceeding two decimal places.
    * Added configurable entry and global shortcuts, continuous entry, duplicate-description validation, and attachments.
  * Dashboard and charts
    * Added monthly income, expense, net, and transaction-count summaries plus a monthly yearly-summary table.
    * Added expense, income, net, and balance trends with line, area, and bar styles.
    * Added calendar results, category and account pie charts, tag summaries, budget progress, and account balances.
    * Added chart creation, removal, visibility, configuration duplication, drag sorting, and half/full widths.
    * Added single-column yearly chart management and synchronized all cards and charts with active filters.
  * Transaction details and filters
    * Added customizable labels, visibility, order, inline-edit permissions, resizable widths, and automatic-width restoration.
    * Added a primary date-sort lock and same-date secondary sorting, including correct signed-amount order.
    * Added linked multi-value filters for type, necessity, category, account, and tags, plus keyword, amount, date, and cross-month filters.
    * Added inline editing, tag interaction, bulk editing, bulk deletion, and a floating back-to-top action.
    * Added permanently visible synchronized horizontal scrollbars above and below the table, with a fixed left selection column.
  * Accounts, budgets, tags, and attachments
    * Added multiple accounts, account codes and order, transfers, monthly opening-balance corrections, and automatic carry-over.
    * Added overall and category budgets with a dedicated budget editor.
    * Added global tag rename, deletion, bulk management, and related-transaction handling.
    * Added receipt and invoice drag-and-drop, mobile file selection, automatic naming, Markdown previews, and editor previews.
  * Data and files
    * Added CSV import with field-conversion confirmation, failed-row reasons, and percentage progress.
    * Added CSV export with configurable scope, name, and location, including external desktop destinations.
    * Added vault and external-folder legacy conversion, duplicate skipping, and expression migration.
    * Added delete confirmation, a configurable 0–15 second undo window, and bulk tag file updates.
  * Interface, formats, and localization
    * Added configurable income and expense colors, currency symbol, three grouping styles, year-month and date formats, 12/24-hour time, and any first day of the week.
    * Added Simplified Chinese, Traditional Chinese, English, French, Russian, Spanish, Arabic, Japanese, Korean, German, Portuguese, and Persian interfaces.
    * Rebuilt responsive desktop, phone, and tablet layouts and improved touch sorting, inputs, actions, alignment, safe areas, and horizontal scrolling.
    * Fixed page jumps on dashboard or settings interaction, stale deletion state, missing empty-result headers, and multiple mobile control alignment issues.
    * Fixed the mobile color picker being stretched into an oval by the settings layout.
    * Added dashboard state persistence, a back-to-top action, community panels, version details, and GitHub Release installation notes.

* [V1.4](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/commit/ff22802) 2025-07-25
  * 文档修复
    * 修复 README 中示例图片在 GitHub 页面无法显示的问题。
    * 将 Obsidian 内部嵌入语法改为标准 Markdown 图片链接。
  * Documentation fixes
    * Fixed example images that were not displayed on GitHub.
    * Replaced Obsidian embed syntax with standard Markdown image links.

* [V1.3](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/commit/615b744) 2025-07-25
  * 文档排版
    * 调整 README 示例图片区域的排版和间距。
  * Documentation layout
    * Adjusted spacing and layout around README example images.

* [V1.2](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/commit/fe99723) 2025-07-25
  * 模板整理
    * 将单日记账、多日记账和月汇总模板统一移动到 `Template/` 目录。
    * 更新 README 的模板下载和使用说明，并修正文件结构示例缩进。
  * Template organization
    * Moved the single-day, multi-day, and monthly-summary templates into `Template/`.
    * Updated the README instructions and corrected the directory-tree indentation.

* [V1.1](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/commit/450347b) 2025-07-25
  * 文档修复
    * 修正 README 中 Obsidian、模板、账目和汇总目录树的排版。
  * Documentation fixes
    * Corrected the README directory tree for the vault, templates, transactions, and summaries.

* [V1.0](https://github.com/beimohai/Easy-Bookkeeping-Obsidian/commit/70139e3) 2025-07-25
  * 首次发布
    * 首次公开基于模板的 Easy Bookkeeping。
    * 提供单日记账、多日连续记账和月汇总模板。
    * 使用 Templater 录入账目，使用 Dataview JS 汇总月度数据。
    * 按日期和账目名称拼音排序，并提供记账与月汇总示例图片。
  * Initial release
    * Published the first template-based version of Easy Bookkeeping.
    * Added single-day, multi-day continuous-entry, and monthly-summary templates.
    * Used Templater for entry and Dataview JS for monthly summaries.
    * Sorted transactions by date and description pinyin and added example images.

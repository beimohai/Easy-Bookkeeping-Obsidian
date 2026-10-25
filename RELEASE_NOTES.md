# Easy Bookkeeping 3.0.0

## 中文

3.0.0围绕“简洁、方便、高度自定义”，升级Markdown存储、账本管理、筛选分析与安全恢复。

默认基础界面和设置排布保持正式版2.0.11的结构；下面新增的存储切换、AI和高级管理功能统一置于设置末尾的“Beta功能”，总开关与单项开关默认关闭，按需开启。关闭后保留现有文件和配置，已有每日文件及财务扩展继续兼容读取；完整性检查与中断恢复始终保留。

### 更新内容

- 每笔新版账目都有 UUID；每日文件中的每笔账目也保有独立 UUID，编辑、删除和撤销只影响目标记录。
- 启用Beta中的“账目Markdown存储”后，可确认切换“一笔账目一个md文件”和“一天一个md文件”。转换会先写入目标格式，成功后才将旧文件移至系统回收站并回收空文件夹。
- 旧版账目可转换为新版 Properties 与 UUID；仓库内成功转换的原文件会清除以避免重复统计，外部导入保留源文件。
- 默认保留年度统计；启用Beta中的“扩展周期统计”后可切换周、月、季、年，年度模式保留月度表格和年度图表。
- 账本管理集中管理借贷、周期记账、模板、多币种、健康检查与恢复。借贷支持部分结算与到期状态，本金影响余额、不计入收支；周期账目先预览再确认，支持月末与闰年日期，并按规则与日期防止重复生成。
- 多币种支持手动汇率及主动获取Frankfurter参考汇率；保留原币、本位币、汇率与日期快照，不重算历史账目。账目菜单支持退款、报销到账、拆分及UUID链接，保留原支出并关联实际到账。
- 待办与预测合并待退款、待报销、部分到账进度与未来现金流；提供可选到期提醒、预算结转、按月预算快照与手动储蓄目标。功能关闭后保留数据。
- 筛选与月报支持收藏完整筛选条件，预览并生成当前筛选快照的月报笔记，已有文件不覆盖。
- AI分析支持Chat Completions、Anthropic Messages、Gemini generateContent及无密钥本地服务。从三点菜单打开，发送前预览汇总、修改提示词；只分析已筛选账目，不发送单笔内容、备注、标签值、账户值或附件。回复使用Markdown预览，支持标题、段落、列表、表格和原文切换；提示词明确分析范围、证据与数据限制。
- 健康检查提供问题解释、修复预览、缺失ID补齐、索引重建和报告导出；迁移及部分批量操作保留恢复日志，中断或失败可恢复，外部改动冲突时停止覆盖。支持笔记中的bookkeeping代码块。
- 恢复备份存放在Vault可索引的`_bookkeeping-recovery`目录，兼容读取旧隐藏恢复日志并保留原件；临时删除使用`_bookkeeping-trash`。转换后的空目录移入回收站，避免隐藏文件或原生目录删除差异导致操作失败。
- 统一管理面板控件宽度、窄窗口布局及12种语言；修复历史账户余额、日期范围、金额精度、保存失败丢输入、重复ID误改误删、周期规则异常、提醒漏计与历史预算覆盖等问题。

### 更新与数据说明

- API密钥保存在插件设置中，可能随仓库或设置同步；请求时用于鉴权，不进入分析提示词。AI分析和获取汇率仅在主动操作时联网。
- 完整备份应包含账目目录和`data.json`，其中保存设置、模板、周期规则、汇率、收藏、预算快照和目标。转换前请备份并暂停其他设备编辑。
- 每日文件会扩大同步与Git的单文件冲突范围；UUID与恢复机制不替代同步工具的冲突处理。恢复备份含账目原文，请按账目数据保护。
- 退款与报销到账作为关联入账，不回写减少原支出；储蓄进度手动维护，不自动转移账户余额。

### Release 文件

请直接下载并安装本 Release 附件中的三个文件：`main.js`、`manifest.json`、`styles.css`。手动覆盖更新时请保留原来的 `data.json`，否则会丢失插件设置。

网盘镜像：[夸克网盘](https://pan.quark.cn/s/6e91aa90fec6)。

## English

Version 3.0.0 expands Markdown storage, ledger management, filtered analysis, and recovery while keeping bookkeeping simple and customizable.

The default basic interface and settings follow stable 2.0.11. New storage switching, AI, and advanced tools are grouped under Beta features at the end of settings. Both the master switch and individual switches default to off. Disabling preserves files and configuration, including existing daily records and financial metadata; integrity protection and interrupted-operation recovery remain active.

### Changes

- Every current record has a UUID; each transaction in a daily file has its own UUID, so editing, deletion, and undo affect only that record.
- Enable Markdown storage under Beta features to switch between one file per transaction and one file per day. The target layout is written before old files move to the system trash.
- Legacy records can be converted to current Properties and UUIDs. Converted vault sources are removed to prevent double counting, while external imports preserve their originals.
- Annual statistics remain the default. Extended period statistics in Beta add week, month, and quarter views while retaining monthly tables and yearly charts.
- Ledger management brings together loans, recurring entries, templates, currencies, diagnostics, and recovery. Loans support partial settlement and due status; principal affects balances without inflating income or expense. Recurring entries require preview and confirmation, preserve month-end/leap-year anchors, and use rule/date occurrence keys to prevent repeats.
- Currencies support manual rates and explicitly fetched Frankfurter reference rates. Frozen amount and rate snapshots preserve historical values. Record actions support refunds, reimbursements, splitting, and UUID links while retaining original expenses.
- Tasks and forecast combine pending refunds/reimbursements, partial receipts, and future cash flow. Optional due reminders, budget rollover, monthly snapshots, and manual savings goals retain their data when disabled.
- Saved filters and reports capture complete filter conditions and generate previewed report notes from the selected snapshot without overwriting files.
- AI supports Chat Completions, Anthropic Messages, Gemini generateContent, and keyless local services. Preview aggregates and edit the prompt before sending. Only filtered aggregates are analyzed, excluding individual descriptions, notes, tag values, account values, and attachments. Replies use Markdown preview with paragraphs, headings, lists, tables, and a source toggle; prompts require evidence and explicit scope limitations.
- Diagnostics provide explanations, repair previews, missing-ID repair, index rebuilding, and exported reports. Recovery journals cover migration and selected batch operations with rollback and external-conflict checks. Notes support bookkeeping code blocks.
- Recovery backups use the Vault-indexed `_bookkeeping-recovery` folder, importing legacy hidden journals while retaining originals. Pending deletion uses `_bookkeeping-trash`; empty migration folders move to trash instead of forced recursive deletion.
- Aligned management controls, responsive layouts, and 12 languages. Fixes cover historical balances, date ranges, precision, lost form input, ambiguous IDs, malformed schedules, reminders, and historical budgets.

### Updating and data

- API keys are stored in plugin settings and may sync with them. They are used for authentication, not included in analysis prompts. AI analysis and rate fetching connect only when requested.
- Back up the ledger folder and `data.json`, which stores settings, templates, rules, rates, saved views, budget snapshots, and goals. Pause editing on other devices before conversion.
- Daily files increase the scope of individual sync/Git conflicts. UUIDs and recovery do not replace the sync tool's conflict resolution. Recovery backups contain original financial records.
- Refunds and reimbursements are linked inflows; original expenses remain intact. Savings progress is maintained manually and does not transfer account balances.

### Release assets

Install the three attached files: `main.js`, `manifest.json`, and `styles.css`. When updating manually, keep the existing `data.json` or plugin settings will be lost.

Cloud-drive mirror: [Quark Drive](https://pan.quark.cn/s/6e91aa90fec6).

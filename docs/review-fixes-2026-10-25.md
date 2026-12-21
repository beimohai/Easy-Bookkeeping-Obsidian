# 发布审查修复（2026-10-25，未发布）

## 已修改

| 审查项 | 处理 |
| --- | --- |
| AI、预算的unsafe assignment/call | 等价数组索引替代ES2022的`.at()`，兼容项目ES2021类型库 |
| 嵌入查询的unsafe assignment/member/argument | `Map<string, string>`保留参数覆盖和过滤语义，避免`Object.fromEntries`推断为any |
| setTimeout/clearTimeout | AI、汇率、嵌入统一使用窗口计时器，清理时判断未初始化状态 |
| 不必要断言 | 移除已收窄数组项、字典键和翻译字符串的断言；输入法事件改用属性收窄，兼容不同窗口事件对象 |
| 不必要反引号转义 | 月报代码围栏使用普通字符串，生成内容不变 |
| 重复max-height | 保留动态视口高度声明；插件最低支持版本的渲染引擎支持该单位 |
| CSS !important | 以更具体的删除按钮和AI隐藏状态选择器替代 |
| CSS :has | 设置和管理面板渲染后标记实际输入行，保持原列宽、换行和移动端布局规则；不使用持续DOM观察器 |

## 保留项目

- Vault Enumeration是行为建议，不是检测到越权读写。当前账目扫描、历史格式兼容、恢复日志和目录选择仍使用Vault枚举后按目录过滤。直接改成局部遍历会改变发现与索引语义，本次不改动。
- Clipboard Access仅对应用户主动点击“复制账目链接”后的`navigator.clipboard.writeText`，没有读取系统剪贴板；移除会损失明确的复制功能。
- `display()`已弃用，但现有设置依赖原有自定义布局。遵守`.codex/skills/continue-easy-bookkeeping/SKILL.md`中不直接迁移声明式设置页的要求，保留当前六类设置与Beta区域。

## 验证及边界

- 本地使用类型感知ESLint检查全部src：unsafe assignment、call、member access、argument、无必要断言及无意义转义规则均通过；没有使用禁用规则注释。
- Stylelint针对重复属性、important声明、`:has()`选择器检查通过。
- TypeScript类型检查与生产构建通过；默认回归119项中118项通过，真实磁盘迁移用例按默认配置跳过。本次未修改账目存储行为，未重复耗时的完整磁盘迁移。
- 官方Obsidian CLI在测试库中临时替换CSS、标记实际管理表单并比较30个元素的12项计算样式；无差异，随后恢复原CSS、临时表单和内存设置。覆盖当前桌面主题，未穷举第三方主题或移动端实机。
- 这份记录是本地检查结果，不等同于市场审查器重新运行。正式3.0.0的标签、附件和证明不变；源码修复尚未提交或发布。

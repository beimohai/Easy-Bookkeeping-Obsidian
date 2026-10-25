# 3.0.0发布准备

版本号为`3.0.0`，最低Obsidian版本为`1.13.0`。Git标签使用`3.0.0`，不带`v`。本文件提供待执行的提交与发布命令，不代表已经提交或上线。

## 已准备内容

- `manifest.json`、`package.json`、`package-lock.json`和`versions.json`版本信息一致。
- 中英文README安装说明与三个Release附件一致；保留网盘、BRAT、源码构建和插件市场入口。
- `ChangeLog.md`汇总本次3.0.0开发记录；`RELEASE_NOTES.md`可直接用于GitHub Release正文。
- 基础设置以正式版2.0.11为基准，新功能集中在默认关闭的Beta区；AI回复支持Markdown预览与原文。相关回归见[Beta与AI检查](beta-and-ai-2026-10-25.md)。
- `npm run release:prepare`依次执行回归、生产构建、版本与发布材料检查，并生成`.release/3.0.0/`。
- GitHub Actions在推送版本标签后执行同样的检查，通过后创建Release草稿，只上传`main.js`、`manifest.json`和`styles.css`。需要在GitHub核对草稿后点击发布。

本次通过Obsidian CLI验证桌面实际加载、基础设置、AI Markdown以及真实Vault转换、编辑、删除撤销和恢复；没有使用computer-use，也未覆盖全部主题和移动端实机。最终证据见[发布验收](release-verification-2026-10-25.md)，先前核对见[检查报告](style-and-regression-2026-10-25.md)。

## 本地准备

在项目根目录运行，要求Node.js 20或更高版本：

```powershell
npm ci
npm run release:prepare
git diff --check
git status --short
```

生成目录：

```text
.release/3.0.0/
  easy-bookkeeping/
    main.js
    manifest.json
    styles.css
  RELEASE_NOTES.md
  SHA256SUMS.txt
  release.json
```

可选网盘安装包（只打包插件文件夹，不包含设置、测试账目或校验报告）：

```powershell
Compress-Archive -LiteralPath '.release/3.0.0/easy-bookkeeping' -DestinationPath '.release/3.0.0/easy-bookkeeping-3.0.0.zip' -Force
```

SHA-256与发布元数据留作本地核对，GitHub插件附件仍仅上传三个文件。`npm run release:check`用于只读核验当前生产产物；源码变更后应重新运行`release:prepare`。

## 提交与生成Release草稿

下面命令需在核对变更及测试结果后执行；不会由准备脚本自动运行：

```powershell
git add .github/workflows/release.yml .gitignore scripts tests docs src styles.css manifest.json package.json package-lock.json versions.json README.md README_zh-CN.md ChangeLog.md RELEASE_NOTES.md
git diff --cached --stat
git diff --cached --check
git commit -m "Release 3.0.0: ledger management, dual storage, planning and recovery"
git push origin main
git tag -a 3.0.0 -m "Easy Bookkeeping 3.0.0"
git push origin 3.0.0
```

推送标签后，等待Release workflow通过；检查草稿版本、双语正文和三个附件，再发布。插件市场已收录的插件依赖对应版本的公开GitHub Release检查更新；草稿阶段不对普通用户发布。网盘镜像需另外更新本地生成的zip，不由脚本自动上传。

如果远端已存在`3.0.0`标签或同名Release，先核对其提交和附件，不覆盖已有版本。若最终发布日期改变，同步调整设置页更新日期、更新日志及发布说明，再重新构建。

## 测试库部署

目标为`D:\Documents\Obsidian_test\.obsidian\plugins\easy-bookkeeping`，只替换三个插件文件，保留`data.json`和账目目录。部署前的文件保存在测试库根目录的独立`.bookkeeping-deploy-backup-*`目录。

文件部署完成后，在Obsidian重新加载Easy Bookkeeping或重启Obsidian才会使用新代码。安装文件哈希一致只证明部署正确，不替代运行中的界面检查。

2026-10-25部署记录：三个安装文件与发布目录SHA-256一致，测试库`data.json`保持原哈希；旧文件备份保存在`.bookkeeping-deploy-backup-3.0.0-20261025-d3a1cf12`。本轮未执行界面重载。默认回归108项通过，真实账本检查默认跳过，已在本轮前的独立副本检查中通过；发布校验和标签不匹配拒绝检查通过。

2026-10-25 Beta收敛后再次部署：基础设置恢复2.0.11排布，新增功能默认关闭，AI支持Markdown预览与原文切换。回归116项通过，1项真实账本测试按默认配置跳过，类型检查、生产构建和发布校验通过。三个安装文件哈希与发布目录一致，安装zip已重新生成且仅含三个插件文件；`data.json`哈希保持不变。此次备份为`.bookkeeping-deploy-backup-3.0.0-beta-20261025-a16bb9d7`。未执行Obsidian重载或界面实测。

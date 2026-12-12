# Changelog

本项目的重要变更都记录在这里。
格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [1.1.0] - 2026-12-12

### 新增

- **PWA 支持**：`manifest.webmanifest` + Service Worker，可添加到手机主屏幕、断网也能打开
- **数据导入 / 导出**：一键导出全部待办为 JSON 备份，支持从备份文件批量恢复（自动还原完成状态）
- PWA 图标：192 / 512 / maskable 512，渐变底 + 白色对勾
- 服务器新增静态资源路由，正确返回 `manifest.webmanifest`、`sw.js`、`icons/*` 的 MIME 类型
- CI 增加静态资源与前端关键逻辑的检查

### 修复

- **前端所有写操作从未生效**：`api()` 组装了 `method` / `body` 却调用 `fetch(p)`，导致新增、编辑、勾选、删除实际都发成了 GET。已改为 `fetch(p, o)`
- README 补充 PWA 安装说明、备份格式说明与新的项目结构

## [1.0.0] - 2026-12-12

### 新增

- 完整的 README：项目定位、界面截图、真实目录结构、三平台部署说明、API 文档
- MIT LICENSE，允许自由使用与二次开发
- GitHub Actions CI：Node 18 / 20 / 22 三版本跑语法检查 + API 冒烟测试（增删改查）
- Issue 模板（Bug / 功能建议）与 PR 模板
- 仓库描述与 10 个 topics

### 修复

- README 中不存在的 `api/` 目录描述，更正为实际的 `netlify/functions/api.js`

## 更早

- `🐛 修复 Railway 端口绑定和调试日志`

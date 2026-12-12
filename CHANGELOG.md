# Changelog

本项目的重要变更都记录在这里。
格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [Unreleased]

### 计划中

- 在线 Demo
- 数据导出 / 导入（JSON）
- 深色模式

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

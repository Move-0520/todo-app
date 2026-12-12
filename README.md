# 📋 待办清单 · Todo App

**一个零依赖、可自托管的待办清单应用。** 只用 Node.js 内置模块，不需要数据库、不需要 npm install，`node server.js` 就能跑。

[![CI](https://github.com/Move-0520/todo-app/actions/workflows/ci.yml/badge.svg)](https://github.com/Move-0520/todo-app/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](package.json)
[![Dependencies](https://img.shields.io/badge/dependencies-0-blue)](package.json)

![界面截图](docs/screenshot.png)

## ✨ 功能

- **添加 / 编辑 / 删除** —— 双击标题直接改，悬停出现删除
- **完成状态** —— 点圆圈勾选，已完成自动划线
- **筛选** —— 全部 / 进行中 / 已完成
- **一键清理** —— 清除所有已完成事项
- **数据持久化** —— 本地写 JSON 文件，重启不丢
- **响应式** —— 手机浏览器也能正常用
- **零依赖** —— 没有 node_modules，没有供应链风险

## 🚀 快速开始

```bash
git clone https://github.com/Move-0520/todo-app.git
cd todo-app
node server.js
```

打开 <http://localhost:3000>。需要 Node.js 18+。

改端口：`PORT=8080 node server.js`

## 🗂️ 项目结构

```
todo-app/
├── server.js                 # 本地服务器（静态托管 + REST API）
├── lib/
│   └── db.js                 # JSON 文件读写，自动初始化
├── public/
│   └── index.html            # 单页前端（HTML + CSS + 原生 JS）
├── data/
│   └── todos.json            # 数据文件，首次运行自动创建
├── netlify/
│   └── functions/api.js      # Netlify Functions 版本接口
├── docs/
│   └── screenshot.png
├── netlify.toml              # Netlify 部署配置
├── vercel.json               # Vercel 部署配置
├── railway.json              # Railway 部署配置
└── package.json
```

> 单文件 `server.js` 同时负责静态资源和 API，所以本地和 Vercel / Railway 用法一致；Netlify 走 `netlify/functions/api.js`。

## 📡 API

| 方法 | 路径 | Body | 说明 |
| --- | --- | --- | --- |
| `GET` | `/api/todos` | — | 获取全部待办 |
| `POST` | `/api/todos` | `{"title":"写周报"}` | 新增 |
| `PUT` | `/api/todos/:id` | `{"completed":true}` / `{"title":"新标题"}` | 更新 |
| `DELETE` | `/api/todos/:id` | — | 删除 |

## ☁️ 部署

仓库里已经放好了三家平台的配置，导入后基本不用改设置：

| 平台 | 说明 |
| --- | --- |
| **Vercel** | 导入仓库 → 自动识别 Node.js → Deploy |
| **Railway** | 导入仓库 → 自动读取 `railway.json` |
| **Netlify** | 导入仓库 → 自动读取 `netlify.toml`，走 Functions |

> 注意：Serverless 平台的 `/tmp` 是临时的，重启后数据会丢。要长期保存数据请自托管，或把 `lib/db.js` 换成真实数据库。

## 🛠️ 技术栈

- **后端**：Node.js 原生 `http` 模块（无 Express）
- **前端**：原生 HTML / CSS / JavaScript（无框架）
- **存储**：JSON 文件

## 📄 License

[MIT](LICENSE) © 2026 Move-0520

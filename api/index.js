// Vercel Function 入口（Node.js Runtime）
// 部署时 Vercel 执行 npm install，从 devDependencies 注入 @vercel/node 运行时；
// 本地开发不需要这个文件，直接 `node server.js`。
// 所有请求由 vercel.json 的 rewrites 转发到这里，由本函数统一处理路由。
const fs = require("fs");
const path = require("path");
const url = require("url");
const { readTodos, writeTodos, nextId } = require("../lib/db");

// 前端页面（与 server.js / Netlify 共用 public/index.html）
const HTML_PATH = path.join(__dirname, "..", "public", "index.html");
let INDEX_HTML = "";
try { INDEX_HTML = fs.readFileSync(HTML_PATH, "utf-8"); } catch {}

// PWA 静态资源
const STATIC_MIME = {
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

// @vercel/node 会把 JSON body 解析成对象，这里兼容对象与原始字符串两种情况
function parseBody(body) {
  if (body === undefined || body === null || body === "") return null;
  if (typeof body === "object") return body;
  try { return JSON.parse(body); } catch { return null; }
}

function serveStatic(pathname, res) {
  const allowed =
    pathname === "/manifest.webmanifest" ||
    pathname === "/sw.js" ||
    pathname.startsWith("/icons/");
  if (!allowed) return false;

  const publicDir = path.join(__dirname, "..", "public");
  const file = path.normalize(path.join(publicDir, pathname.replace(/^\/+/, "")));
  if (!file.startsWith(publicDir + path.sep)) {
    res.statusCode = 403;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("Forbidden");
    return true;
  }

  let data;
  try {
    data = fs.readFileSync(file);
  } catch {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("Not found");
    return true;
  }

  const ext = path.extname(file).toLowerCase();
  res.statusCode = 200;
  res.setHeader("Content-Type", STATIC_MIME[ext] || "application/octet-stream");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.end(data);
  return true;
}

function handleAPI(req, res, pathname) {
  const todos = readTodos();
  const json = (data, status) => {
    res.statusCode = status;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(data));
  };

  if (req.method === "GET" && pathname === "/api/todos") { json(todos, 200); return; }

  if (req.method === "POST" && pathname === "/api/todos") {
    const data = parseBody(req.body);
    if (!data || !data.title || typeof data.title !== "string" || data.title.trim().length === 0) {
      json({ error: "标题不能为空" }, 400);
      return;
    }
    const todo = {
      id: nextId(todos),
      title: data.title.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    todos.push(todo);
    writeTodos(todos);
    json(todo, 201);
    return;
  }

  const match = pathname.match(/^\/api\/todos\/(\d+)\/?$/);
  if (match) {
    const id = parseInt(match[1], 10);
    const idx = todos.findIndex((t) => t.id === id);
    if (idx === -1) { json({ error: "待办事项不存在" }, 404); return; }

    if (req.method === "PUT") {
      const data = parseBody(req.body);
      if (!data) { json({ error: "无效的请求数据" }, 400); return; }
      if (data.title !== undefined) {
        if (typeof data.title !== "string" || data.title.trim().length === 0) {
          json({ error: "标题不能为空" }, 400);
          return;
        }
        todos[idx].title = data.title.trim();
      }
      if (data.completed !== undefined) todos[idx].completed = Boolean(data.completed);
      todos[idx].updatedAt = new Date().toISOString();
      writeTodos(todos);
      json(todos[idx], 200);
      return;
    }

    if (req.method === "DELETE") {
      todos.splice(idx, 1);
      writeTodos(todos);
      json({ message: "删除成功" }, 200);
      return;
    }
  }

  json({ error: "接口不存在" }, 404);
}

module.exports = async (req, res) => {
  const pathname = url.parse(req.url || "/").pathname || "/";

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") { res.statusCode = 204; res.end(); return; }
  if (pathname.startsWith("/api/")) { handleAPI(req, res, pathname); return; }
  if (serveStatic(pathname, res)) return;

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(INDEX_HTML);
};

# 部署指南 — HRBP 组织诊断工具 (飞书外)

## 概览

| 层 | 平台 | 免费额度 | 需要信用卡 |
|---|------|---------|:--:|
| 数据库 | Supabase | 500MB Postgres | ❌ |
| 后端 | Render | 512MB 24x7 | ❌ |
| 前端 | Vercel | 100GB/月 | ❌ |

---

## 第一步：Supabase 数据库

1. 打开 https://supabase.com → **Start your project**（GitHub 登录）
2. 创建组织 → **New project**
   - Name: `org-diagnosis`
   - Database Password: 设一个记住
   - Region: Northeast Asia (Tokyo)
3. 创建后 → **Project Settings** → **Database** → **Connection string**
   - 选 **URI** 标签
   - 复制整行，把 `[YOUR-PASSWORD]` 换成你设的密码
   - 得到类似: `postgresql://postgres:xxx@db.xxx.supabase.co:5432/postgres`

这个就是 `DATABASE_URL`

---

## 第二步：推代码到 GitHub

Render 和 Vercel 需要从 GitHub 拉代码。

```bash
cd C:\Users\10145\org-diagnosis-tool
git init
git add -A
git commit -m "Initial: HRBP org diagnosis tool (standalone)"
# 在 GitHub 创建新仓库 org-diagnosis-tool
git remote add origin https://github.com/<你的用户名>/org-diagnosis-tool.git
git push -u origin main
```

---

## 第三步：Render 后端部署

1. 打开 https://render.com → GitHub 登录
2. **New +** → **Web Service**
3. 连接你的 GitHub 仓库
4. 配置：
   - Name: `org-diagnosis-api`
   - Build Command: `npm install && npm run build:server`
   - Start Command: `node dist/server/main.js`
5. **Environment Variables** 添加：

| Key | Value |
|-----|-------|
| `DATABASE_URL` | Supabase 的 URI |
| `OPENAI_API_KEY` | `sk-a168690cdbde48ada5d6b65bb2758b1b` |
| `OPENAI_BASE_URL` | `https://api.deepseek.com/v1` |
| `OPENAI_MODEL` | `deepseek-chat` |
| `NODE_ENV` | `production` |
| `PORT` | `3000` |

6. **Create Web Service** — 等 2-3 分钟构建
7. 得到后端 URL: `https://org-diagnosis-api.onrender.com`

---

## 第四步：Vercel 前端部署

1. 打开 https://vercel.com → GitHub 登录
2. **Add New** → **Project**
3. 导入同一个 GitHub 仓库
4. 配置：
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Framework Preset: Vite
5. **Environment Variables**:

| Key | Value |
|-----|-------|
| `VITE_API_BASE` | 第三步获得的 Render URL |
| `VITE_AI_SERVICE_PROVIDER` | `openai` |

6. **Deploy** — 等 1-2 分钟
7. 得到前端 URL: `https://org-diagnosis-tool.vercel.app`

---

## 第五步：数据库迁移

部署完成后，本地跑一次迁移把表创建到 Supabase：

```bash
cd C:\Users\10145\org-diagnosis-tool
set DATABASE_URL=postgresql://...(你的Supabase URI)
npx drizzle-kit push
```

---

## 完成

- 前端: `https://org-diagnosis-tool.vercel.app`
- 后端: `https://org-diagnosis-api.onrender.com`
- 数据库: Supabase Project

# 🤖 Crow5 · 数字人对话终端

> 高科技感 AI 数字人桌面终端：亚洲甜美风美女 + MiniMax 多模态大脑 + 实时情绪切换

![status](https://img.shields.io/badge/status-ready-brightgreen) ![version](https://img.shields.io/badge/version-2.0-blue) ![license](https://img.shields.io/badge/license-MIT-purple)

---

## ⚡ 30 秒极速上手

### 步骤 1：双击启动
双击根目录下的 **`start.bat`**（Windows），脚本会自动：
1. 检查 Node.js（需 18+）
2. 创建 `.env`（首次）
3. 安装依赖（首次）
4. 启动后端服务（端口 2001）
5. 弹出 `prototype/index.html`

### 步骤 2：设置 API Key
页面加载后，按 **Ctrl+K**（或点"🔑 设置 API Key"按钮）。
去 [MiniMax 控制台](https://platform.minimaxi.com/user-center/basic-information/interface-key) 创建 **按量付费 Key**，粘贴保存。

### 步骤 3：体验
- 直接打字聊天 → 数字人会切换表情（无需后端也行，有兜底回复）
- 点"✨ 批量生 6 张" → 30-60 秒后看到 6 张 AI 真人头像（亚洲甜美）
- 之后每条消息会根据 AI 回复自动切换表情

> **不想用 API？双击 `prototype/index.html` 也能玩** —— 默认 6 张 Unsplash CC0 美女图 + 本地兜底回复，全功能体验。

---

## 🎯 截图（功能说明）

| 区域 | 功能 |
|------|------|
| **左侧** | 3D 光晕环绕的数字人头像 + 实时情绪标签（happy/thinking/surprised/shy/calm/talking）|
| **右上角** | API 地址配置 + 测试连接 |
| **左下角** | 三个按钮：设置 Key / 生成本地头像 / 批量生 6 张 |
| **右侧** | 赛博朋克风格聊天面板 + 快捷提问 + 输入回车发送 |
| **快捷键** | `Ctrl+K` 打开 Key 设置 · `Enter` 发送消息 |

---

## 📡 端口规划

| 服务 | 端口 | 启动命令 |
|------|------|----------|
| **前端 prototype** | 无（本地文件） | 双击 `prototype/index.html` |
| **前端 Vite 正式版** | 1001 | `cd project/frontend && npm run dev` |
| **后端 API 代理** | **2001** | `cd project/backend && npm run dev` |

> 已扫描 `D:/claudeWORK/项目/`，无端口冲突。

---

## 🚀 完整启动流程（手动版）

### 后端
```bash
cd D:/claudeWORK/项目/crow5/project/backend
cp .env.example .env       # 编辑填 API_KEY
npm install
npm run dev
```
后端启动后访问 `http://localhost:2001/api/health`，应返回：
```json
{"status":"ok","service":"crow5-backend","apiKeyLoaded":true,"timestamp":"..."}
```

### 前端（两种选择）

#### 选择 A：prototype（零构建，最快）
直接双击 `prototype/index.html`，浏览器打开即可。

#### 选择 B：Vite + React 正式版（更专业）
```bash
cd D:/claudeWORK/项目/crow5/project/frontend
npm install
npm run dev
```
访问 `http://localhost:1001`（待开发完成）

---

## 🔑 获取 API Key

1. 注册 [MiniMax 开放平台](https://platform.minimaxi.com)
2. 进 [接口密钥](https://platform.minimaxi.com/user-center/basic-information/interface-key)
3. **必须选"按量付费"**（才能用图像生成）
4. 复制 `sk-cp-xxx...` 到 `.env` 的 `API_KEY=`

---

## 📁 目录结构

```
crow5/
├── readme.md                       # 本文件
├── start.bat                       # ⭐ 一键启动（Windows）
├── stop.bat                        # 一键停止
├── prototype/                      # ⭐ 单文件 Demo（零构建）
│   └── index.html
├── project/
│   ├── backend/                    # 后端 API 代理（端口 2001）
│   │   ├── server.js
│   │   ├── routes/
│   │   │   ├── health.js
│   │   │   ├── chat.js             # /api/chat → MiniMax M3
│   │   │   └── avatar.js           # /api/generate-avatar / batch
│   │   ├── package.json
│   │   ├── .env.example
│   │   └── README.md
│   └── frontend/                   # Vite + React 正式版（占位）
├── database/                       # 数据库脚本（占位）
├── utils/                          # 工具（占位）
├── doc/                            # 文档（占位）
└── 交付文件/                        # 历史交付
```

---

## 🔌 MiniMax API 对接

| 用途 | 端点 | 模型 |
|------|------|------|
| 对话 | `POST /anthropic/v1/messages` | `MiniMax-M3` |
| 生图（单张） | `POST /v1/image_generation` | `image-01-live` |
| 生图（6 情绪批量） | 同上 × 6 并发 | `image-01-live` |
| （预留）语音 | `POST /v1/t2a_v2` | `speech-2.8-hd` |
| （预留）视频 | `POST /v1/video_generation` | `MiniMax-Hailuo-2.3` |

---

## 🎨 视觉规范

| 元素 | 规格 |
|------|------|
| 主色 | `#00F0FF` 霓虹青 / `#B14CFF` 紫粉 |
| 背景 | 深空黑 `#050810` + 双径向渐变 |
| 字体 | Inter + JetBrains Mono |
| 特效 | 玻璃拟态 / 粒子 / 扫描线 / 网格 / 光晕 |

---

## 🧪 验收清单

跑通下面的步骤 = 项目交付成功：

- [ ] `start.bat` 双击能起后端（端口 2001）
- [ ] `http://localhost:2001/api/health` 返回 `{"status":"ok"...}`
- [ ] `prototype/index.html` 双击能打开，主页 1 秒内首屏
- [ ] 默认显示 6 张 Unsplash 占位美女头像之一
- [ ] 输入消息 → 显示回复 + 数字人表情切换
- [ ] 设置 API Key + 测试连接 → 后端在线提示
- [ ] 点"✨ 批量生 6 张" → 等 30-60s → 6 张 AI 头像就位
- [ ] 之后每条 AI 回复触发对应情绪头像切换
- [ ] PC / 平板 / 手机三端布局正常（缩窗口测试）

---

## 🛠️ 故障排查

### Q1：双击 start.bat 后窗口闪退
**A**：打开 cmd 手动跑一下看报错。99% 是 Node.js 没装或版本太低。

### Q2：后端跑起来但页面显示"离线"
**A**：检查 `prototype` 页面右上角的 API 地址，默认是 `http://localhost:2001`。如果后端换端口了要同步改。

### Q3：生图失败 "API_KEY not configured"
**A**：编辑 `project/backend/.env`，填入完整 Key（`sk-cp-xxx...`），重启后端。

### Q4：生图失败 "余额不足"
**A**：去 [MiniMax 充值](https://platform.minimaxi.com/user-center/payment)。`image-01-live` 生图 ≈ ¥0.3/张。

### Q5：Unsplash 占位图加载失败（科学上网问题）
**A**：本地占位用 Unsplash CDN，国内可能不稳。生产环境用 AI 生图后不再依赖。

### Q6：端口 2001 被占用
**A**：编辑 `start.bat` 里的 `start "Crow5-Backend"...` 命令，把 `server.js` 改成 `server.js PORT=2002`。

---

## 📊 当前进度

| # | 项 | 状态 | 备注 |
|---|----|------|------|
| 1 | 目录骨架 | ✅ | 6 大目录齐全 |
| 2 | 后端代理 | ✅ | Express + 3 路由 |
| 3 | 单文件 prototype | ✅ | 含占位 + 离线兜底 |
| 4 | 一键启动脚本 | ✅ | start.bat / stop.bat |
| 5 | README + 故障排查 | ✅ | 本文档 |
| 6 | 前端 Vite+React 正式版 | ⏳ | 项目占位 |
| 7 | 数据库 | ⏳ | 占位（无状态后端） |
| 8 | 自动化测试 | ⏳ | 待补 |
| 9 | CI/CD | ⏳ | 待补 |

---

## 📝 进度记录

- **2026-07-03**：项目启动，确认数字人终端方向
- **2026-07-03**：敲定 MiniMax 多模态 API（对话 + 生图共用 Key）
- **2026-07-03**：搭目录 + 后端 + 一键启动 + 离线可玩 prototype

---

🤖 **由 Crow5 多 Agent 协同构建** · 主代理 Reinhard / 实现 Rem / 测试 Emilia

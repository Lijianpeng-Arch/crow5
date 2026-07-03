// Crow5 后端服务 - MiniMax API 代理
// 功能：聊天 (M3模型) + 头像生成 (image-01-live)
// 端口：2001

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { handleChat } from './routes/chat.js';
import { handleGenerateAvatar, handleGenerateBatchAvatars } from './routes/avatar.js';
import { handleHealth, handlePing } from './routes/health.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 2001;
const API_BASE = process.env.API_BASE_URL || 'https://api.minimaxi.com';

app.use(cors({ origin: '*', methods: ['GET', 'POST'], allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(express.json({ limit: '10mb' }));

const API_KEY = process.env.API_KEY;
const apiKeyLoaded = !!API_KEY && API_KEY.length > 10;

console.log('\n' + '='.repeat(50));
console.log('🤖  Crow5 后端服务 v2.0');
console.log('='.repeat(50));
console.log(`📡  接口地址:    ${API_BASE}`);
console.log(`🔑  API Key:     ${apiKeyLoaded ? '✅ 已配置 (' + API_KEY.slice(0, 12) + '...)' : '❌ 未配置'}`);
console.log(`🌐  监听端口:    ${PORT}`);
console.log(`⚡  Node 版本:   ${process.version}`);
console.log(`⏰  启动时间:   ${new Date().toISOString()}`);
console.log('='.repeat(50) + '\n');

if (!apiKeyLoaded) {
  console.warn('⚠️  请编辑 project/backend/.env 设置 API_KEY\n');
}

app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const dur = Date.now() - start;
    const color = res.statusCode >= 500 ? '🔴' : res.statusCode >= 400 ? '🟡' : '🟢';
    console.log(`${color} ${req.method} ${req.path} → ${res.statusCode} (${dur}ms)`);
  });
  next();
});

app.get('/', (_req, res) => res.redirect('/api/health'));
app.get('/api/health', handleHealth);
app.get('/api/ping', handlePing);
app.post('/api/chat', handleChat);
app.post('/api/generate-avatar', handleGenerateAvatar);
app.post('/api/generate-batch-avatars', handleGenerateBatchAvatars);

app.use((req, res) => {
  res.status(404).json({ error: 'Not Found', path: req.path });
});

app.use((err, req, res, _next) => {
  console.error('[服务端错误]', err);
  res.status(500).json({ error: err.message || '服务器内部错误' });
});

const server = app.listen(PORT, () => {
  console.log(`🚀 服务已启动: http://localhost:${PORT}`);
  console.log(`📋 试试: curl http://localhost:${PORT}/api/health\n`);
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error(`\n❌ 端口 ${PORT} 已被占用！\n`);
    process.exit(1);
  }
});

process.on('SIGINT', () => {
  console.log('\n\n⏹  正在关闭...');
  server.close(() => process.exit(0));
});

// 健康检查与心跳接口

export async function handleHealth(req, res) {
  const apiKey = process.env.API_KEY;
  res.json({
    status: 'ok',
    service: 'crow5-backend',
    version: '2.0.0',
    apiKeyLoaded: !!apiKey && apiKey.length > 10,
    uptime: process.uptime(),
    node: process.version,
    timestamp: new Date().toISOString()
  });
}

export async function handlePing(_req, res) {
  res.json({ ok: true, ts: Date.now() });
}

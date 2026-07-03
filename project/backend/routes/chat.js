// 聊天接口 - 代理到 MiniMax
// POST /api/chat

import fetch from 'node-fetch';

const API_BASE = process.env.API_BASE_URL || 'https://api.minimaxi.com';

export async function handleChat(req, res) {
  const { messages, system, max_tokens = 1024 } = req.body || {};

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages 必填' });
  }

  const apiKey = process.env.API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'API_KEY 未配置' });

  const defaultSystem = `你是一个温柔、活泼、略带撒娇气质的亚洲甜美少女 AI，名叫「小柔」。
你的回复要简短（不超过 80 字），口语化，偶尔用 emoji。
对话中你需要判断当前回复的情绪，并在回复开头用 XML 标签标注，例如：
<emotion>happy</emotion> 你是开心语气
<emotion>thinking</emotion> 你在思考
<emotion>surprised</emotion> 你惊讶
<emotion>shy</emotion> 你害羞
<emotion>calm</emotion> 你平静
<emotion>talking</emotion> 你在认真说话`;

  try {
    const upstream = await fetch(`${API_BASE}/anthropic/v1/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'X-Api-Key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'MiniMax-M3',
        max_tokens,
        system: system || defaultSystem,
        messages,
        temperature: 1.0,
        stream: false
      })
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      console.error('[聊天] 上游错误:', data);
      return res.status(upstream.status).json({ error: data.error?.message || '上游请求失败' });
    }

    const textBlock = (data.content || []).find(b => b.type === 'text');
    const reply = textBlock?.text || '';
    const emotionMatch = reply.match(/<emotion>(\w+)<\/emotion>/);
    const emotion = emotionMatch ? emotionMatch[1] : 'calm';
    const cleanReply = reply.replace(/<emotion>\w+<\/emotion>\s*/, '').trim();

    res.json({ reply: cleanReply, emotion, raw: data });
  } catch (err) {
    console.error('[聊天] 请求错误:', err);
    res.status(500).json({ error: err.message || '聊天代理请求失败' });
  }
}

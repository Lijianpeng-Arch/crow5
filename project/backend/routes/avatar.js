// 头像生成接口 - 调用 MiniMax 文生图
// POST /api/generate-avatar

import fetch from 'node-fetch';

const API_BASE = process.env.API_BASE_URL || 'https://api.minimaxi.com';

const 情绪标签 = {
  happy: 'radiant happy expression, bright warm smile, eyes lit up, joyful energy',
  thinking: 'thoughtful expression, slightly tilted head, dreamy contemplative eyes, finger near chin',
  surprised: 'surprised expression, eyes wide open, mouth slightly open in delight',
  shy: 'shy blushing expression, looking down shyly, gentle warm smile, soft glow on cheeks',
  calm: 'serene calm expression, soft peaceful gaze, relaxed confident posture',
  talking: 'mouth slightly open like speaking, engaging expressive look, lively eyes'
};

const 默认基础提示词 = `a young beautiful asian woman, sweet smile, soft cinematic lighting,
portrait shot, looking at camera, photorealistic, 8k, ultra detailed,
gentle expression, modern tech background with neon glow, beautiful detailed face,
high quality photography, professional studio lighting`;

export async function handleGenerateAvatar(req, res) {
  const { emotion = 'calm', prompt, aspect_ratio = '1:1', n = 1 } = req.body || {};
  const apiKey = process.env.API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'API_KEY 未配置' });

  const basePrompt = process.env.AVATAR_BASE_PROMPT || 默认基础提示词;
  const emotionTag = 情绪标签[emotion] || 情绪标签.calm;
  const fullPrompt = prompt || `${basePrompt.replace(/\n/g, ' ')}, ${emotionTag}`;

  try {
    const upstream = await fetch(`${API_BASE}/v1/image_generation`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'image-01-live', prompt: fullPrompt, aspect_ratio,
        response_format: 'url', n, prompt_optimizer: true, aigc_watermark: false
      })
    });

    const data = await upstream.json();
    if (!upstream.ok || data.base_resp?.status_code !== 0) {
      return res.status(upstream.status || 500).json({ error: data.base_resp?.status_msg || '头像生成失败' });
    }

    res.json({ emotion, prompt: fullPrompt, imageUrls: data.data?.image_urls || [], taskId: data.id });
  } catch (err) {
    console.error('[头像] 请求错误:', err);
    res.status(500).json({ error: err.message || '头像生成代理请求失败' });
  }
}

export async function handleGenerateBatchAvatars(req, res) {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'API_KEY 未配置' });

  const basePrompt = process.env.AVATAR_BASE_PROMPT || 默认基础提示词;
  const emotions = ['happy', 'thinking', 'surprised', 'shy', 'calm', 'talking'];

  try {
    const promises = emotions.map(emotion => {
      const emotionTag = 情绪标签[emotion];
      const fullPrompt = `${basePrompt.replace(/\n/g, ' ')}, ${emotionTag}`;
      return fetch(`${API_BASE}/v1/image_generation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: 'image-01-live', prompt: fullPrompt, aspect_ratio: '1:1',
          response_format: 'url', n: 1, prompt_optimizer: true, aigc_watermark: false
        })
      }).then(r => r.json()).then(data => ({
        emotion, url: data.data?.image_urls?.[0], ok: data.base_resp?.status_code === 0
      }));
    });

    const results = await Promise.all(promises);
    res.json({ avatars: results });
  } catch (err) {
    console.error('[批量头像] 错误:', err);
    res.status(500).json({ error: err.message || '批量生成失败' });
  }
}

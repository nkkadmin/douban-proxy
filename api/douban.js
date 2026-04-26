/**
 * 豆瓣API代理 - Vercel Serverless Function
 * 为科技风暴APP提供豆瓣数据访问，绕过CORS限制
 */

export default async function handler(req, res) {
  // 设置CORS头，允许任何来源访问
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  // 处理OPTIONS预检请求
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  // 只允许GET请求
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  
  // 获取请求参数
  const { kind, start, limit, category, type } = req.query;
  
  // 验证必需参数
  if (!kind) {
    return res.status(400).json({ 
      error: 'Missing required parameter: kind',
      usage: '/api/douban?kind=movie&start=0&limit=20&category=热门&type=热门'
    });
  }
  
  // 验证kind参数
  if (!['movie', 'tv', 'show'].includes(kind)) {
    return res.status(400).json({ 
      error: 'Invalid kind parameter',
      allowed: ['movie', 'tv', 'show']
    });
  }
  
  // 构建豆瓣API URL
  const doubanUrl = `https://m.douban.com/rexxar/api/v2/subject/recent_hot/${kind}`;
  const params = new URLSearchParams({
    start: start || '0',
    limit: limit || '20',
    category: category || '热门',
    type: type || '热门'
  });
  
  const targetUrl = `${doubanUrl}?${params.toString()}`;
  
  console.log('[豆瓣代理] 请求:', targetUrl);
  
  try {
    // 请求豆瓣API
    const response = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.0',
        'Referer': 'https://movie.douban.com/',
        'Accept': 'application/json, text/plain, */*',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
      },
      // 10秒超时
      signal: AbortSignal.timeout(10000)
    });
    
    // 检查响应状态
    if (!response.ok) {
      console.error('[豆瓣代理] 豆瓣API返回错误:', response.status);
      return res.status(response.status).json({ 
        error: `Douban API returned ${response.status}`,
        message: '豆瓣API返回错误，请稍后重试'
      });
    }
    
    // 解析JSON响应
    const data = await response.json();
    
    console.log('[豆瓣代理] 成功获取数据，项目数:', data.items?.length || 0);
    
    // 返回数据给客户端
    res.status(200).json(data);
    
  } catch (error) {
    console.error('[豆瓣代理] 请求失败:', error.message);
    
    // 区分不同类型的错误
    if (error.name === 'AbortError') {
      return res.status(504).json({ 
        error: 'Request timeout',
        message: '请求超时，请检查网络连接'
      });
    }
    
    return res.status(500).json({ 
      error: 'Failed to fetch from Douban',
      message: '无法访问豆瓣API',
      details: error.message 
    });
  }
}

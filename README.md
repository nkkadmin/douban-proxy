# 豆瓣API代理服务

为科技风暴APP提供豆瓣数据访问的代理服务。

## 🚀 快速部署到Vercel

### 方法1：命令行部署（推荐）

```bash
# 1. 安装Vercel CLI（如果还没安装）
npm install -g vercel

# 2. 登录Vercel
vercel login

# 3. 部署到Vercel
vercel

# 4. 部署到生产环境
vercel --prod
```

### 方法2：通过Vercel网站部署

1. 将此文件夹推送到GitHub仓库
2. 访问 [vercel.com](https://vercel.com)
3. 点击 **New Project**
4. 导入你的GitHub仓库
5. 保持默认设置，点击 **Deploy**

## 📡 API使用

部署成功后，你会得到一个URL，例如：
```
https://your-project.vercel.app
```

### API端点

```
GET /api/douban
```

### 参数

| 参数 | 类型 | 必需 | 说明 | 示例 |
|------|------|------|------|------|
| kind | string | ✅ | 内容类型 | movie, tv, show |
| start | number | ❌ | 起始位置 | 0 |
| limit | number | ❌ | 返回数量 | 20 |
| category | string | ❌ | 分类 | 热门 |
| type | string | ❌ | 类型 | 热门 |

### 示例请求

```bash
# 获取热门电影
https://your-project.vercel.app/api/douban?kind=movie&start=0&limit=20&category=热门&type=热门

# 获取热门剧集
https://your-project.vercel.app/api/douban?kind=tv&start=0&limit=20&category=热门&type=热门

# 获取热门综艺
https://your-project.vercel.app/api/douban?kind=show&start=0&limit=20&category=热门&type=热门
```

### 响应示例

```json
{
  "total": 50,
  "items": [
    {
      "id": "123456",
      "title": "电影名称",
      "card_subtitle": "2024 / 中国大陆",
      "pic": {
        "large": "https://...",
        "normal": "https://..."
      },
      "rating": {
        "value": 8.5
      }
    }
  ]
}
```

## 🔧 配置APP使用代理

部署成功后，在科技风暴APP项目中配置：

### 创建环境变量文件

在 `MoonTV-main/.env.android` 中添加：

```bash
NEXT_PUBLIC_DOUBAN_PROXY=https://your-project.vercel.app/api/douban
```

### 重新构建APP

```bash
cd MoonTV-main
$env:SITE_NAME='科技风暴'
$env:NEXT_PUBLIC_STORAGE_TYPE='localstorage'
pnpm build
npx cap sync android
cd android
.\gradlew.bat assembleDebug --init-script init.gradle
```

## 📊 Vercel免费额度

- ✅ 每月100GB带宽
- ✅ 每天100,000次请求
- ✅ 100GB存储空间
- ✅ 全球CDN加速

对于个人使用完全足够！

## 🔍 测试代理

部署后，在浏览器中访问：

```
https://your-project.vercel.app/api/douban?kind=movie&limit=5
```

应该能看到豆瓣电影数据的JSON响应。

## ⚠️ 注意事项

1. **域名**: 部署后Vercel会分配一个`.vercel.app`域名，记下来配置到APP中
2. **HTTPS**: Vercel自动提供HTTPS，确保使用`https://`
3. **限流**: 如果请求过于频繁，豆瓣可能会限制访问
4. **免费**: Vercel的免费计划对个人使用完全够用

## 🎉 部署成功标志

- ✅ 在浏览器能访问 API 端点
- ✅ 返回正确的JSON数据
- ✅ 没有CORS错误
- ✅ APP能正常加载豆瓣数据

## 📞 问题排查

### 部署失败？

1. 确保已安装Node.js 18+
2. 确保已登录Vercel: `vercel login`
3. 检查文件结构是否正确

### API返回错误？

1. 检查参数是否正确
2. 查看Vercel控制台的日志
3. 确认豆瓣API是否可访问

### APP仍然无法加载？

1. 确认环境变量配置正确
2. 确认已重新构建APP
3. 查看APP日志: `adb logcat | findstr "豆瓣"`

## 📄 许可证

MIT License

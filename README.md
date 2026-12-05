# itjun / 手记

[个人首页](https://itjun.github.io/)的 Hexo 源码。首页展示开源项目与技术笔记，采用暖白底、墨绿标题的 `fieldnotes` 主题。

## 本地预览

```sh
npm ci
npm run dev
```

预览地址：`http://127.0.0.1:4173`。

## 构建

```sh
npm run build
```

静态文件生成到 `public/`。构建与预览均不发布网站。

## 内容维护

- 开源项目：`source/_data/projects.yml`
- 技术文章：`source/_posts/`，保留现有文章地址
- 首页精选文章：`themes/fieldnotes/_config.yml` 中的 `featured_posts`
- 页面模板与样式：`themes/fieldnotes/`

原 Material 主题仍保留在 `themes/material/`。新主题的素材来源和第三方许可见 `themes/fieldnotes/ASSETS.md`。

## 发布

站点源文件位于 [itjun/blog](https://github.com/itjun/blog)，生成文件发布到 [itjun/itjun.github.io](https://github.com/itjun/itjun.github.io)。部署沿用 `_config.yml` 和 `deploy.sh`，需要自行配置可推送展示仓库的凭据。

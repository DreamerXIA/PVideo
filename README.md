# 分段教学视频播放器

## 本地运行

```bash
npm install
npm run dev
```

视频文件放在 `public/videos/`。页面会按 `src/App.jsx` 中的数组顺序显示分段按钮。

## GitHub Pages

工作流会在推送到 `main` 后自动构建，并自动将资源路径设置为仓库子路径。

1. 将项目推送至 GitHub 仓库。
2. 在仓库 **Settings → Pages** 中将 Source 设为 **GitHub Actions**。
3. 推送到 `main` 并等待工作流完成。
4. 通过 `https://用户名.github.io/仓库名/` 访问。

## 普通静态服务器

执行 `npm run build`，将 `dist/` 内全部文件上传到网站根目录即可。Nginx 默认静态文件配置即可支持 MP4 的 Range 请求和进度拖动。

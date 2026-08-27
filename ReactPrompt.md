# React 分段教学视频播放页面开发 Prompt

使用 React + Vite 开发一个极简的分段教学视频播放网页。

## 项目目标

我已经使用 Manim 生成了多段 MP4 教学视频。

现在只需要做一个功能非常单一的网页：

**教师打开网页后，可以观看当前视频，并通过页面底部的按钮切换不同视频片段。**

不要增加其他功能。

不要添加课程介绍、知识总结、章节说明、教学提示、侧边栏、顶部导航、进度统计、登录、收藏、评论、下载等内容。

页面只服务于“播放和切换分段视频”。

---

## 一、技术栈

使用：

- React
- Vite
- 原生 CSS

除非确实必要，不要引入额外 UI 组件库。

项目必须能够执行：

```bash
npm install
npm run dev
npm run build
```

最终：

```text
dist/
```

目录可以直接用于静态部署。

---

## 二、页面结构

整个页面只包含两个主要区域。

### 1. 视频区域

视频作为页面主体。

放置在页面中央。

保持正确宽高比，例如 16:9。

使用 HTML5：

```html
<video>
```

播放 MP4。

视频需要支持：

- 播放
- 暂停
- 拖动进度
- 音量调整
- 全屏

直接使用浏览器原生视频 controls。

不要自己开发复杂播放器。

视频区域尽可能大。

页面不要出现无意义的文字。

---

### 2. 底部分段切换区域

页面底部固定或自然排列一组分段按钮。

例如有 8 个视频：

```text
1  2  3  4  5  6  7  8
```

教师点击对应数字后，立即切换到相应 MP4。

当前正在播放的片段按钮需要有明显但简洁的选中状态。

不要在按钮上增加：

```text
第一章
位移
速度
知识点
下一节
```

等文字。

如果有 8 段，就只显示：

```text
1
2
3
4
5
6
7
8
```

或者使用简洁的小圆点式分页控件。

---

## 三、视频切换逻辑

在 React 中维护当前视频索引。

例如：

```javascript
const videos = [
  "/videos/scene01.mp4",
  "/videos/scene02.mp4",
  "/videos/scene03.mp4",
  "/videos/scene04.mp4",
  "/videos/scene05.mp4",
  "/videos/scene06.mp4",
  "/videos/scene07.mp4",
  "/videos/scene08.mp4",
];
```

使用：

```javascript
const [currentIndex, setCurrentIndex] = useState(0);
```

根据：

```javascript
videos[currentIndex]
```

切换 video 的 `src`。

点击底部按钮：

```javascript
setCurrentIndex(index);
```

切换视频后：

1. 从新视频开头开始。
2. 不需要自动播放。
3. 保持浏览器原生 controls。
4. 不跳转页面。
5. 不刷新整个网页。

必要时通过 React `key` 或 video ref 保证视频资源能够正确重新加载。

---

## 四、视频文件目录

视频统一放置在：

```text
public/
└── videos/
    ├── scene01.mp4
    ├── scene02.mp4
    ├── scene03.mp4
    ├── scene04.mp4
    ├── scene05.mp4
    ├── scene06.mp4
    ├── scene07.mp4
    └── scene08.mp4
```

React 页面通过相对公共路径访问这些文件。

不要：

- Base64 内嵌视频
- 把 MP4 import 到 JS bundle
- 动态请求第三方视频网站
- 使用 GitHub raw 地址作为视频地址

视频和网页静态资源一起部署。

---

## 五、视觉设计

整体采用极简深色风格。

因为 Manim 视频本身使用深色背景，所以网页背景也使用深色，使视频和网页视觉统一。

要求：

- 页面背景深色
- 视频居中
- 视频周围留适量空间
- 不使用复杂卡片
- 不使用渐变背景
- 不使用装饰图片
- 不使用大标题
- 不使用 Logo
- 不使用 Footer
- 不显示说明文字
- 不显示课程总结

底部按钮保持低调。

当前片段按钮稍微突出即可。

不要让网页 UI 抢夺视频内容的注意力。

---

## 六、响应式要求

需要兼容：

- 教室电脑
- 笔记本
- 普通桌面浏览器
- 平板横屏

桌面端视频尽量大。

视频宽度可以使用：

```css
width: min(90vw, 1400px);
```

并保持：

```css
aspect-ratio: 16 / 9;
```

不要因为不同屏幕尺寸造成视频变形。

页面高度不足时允许自然缩放。

---

## 七、部署要求

项目必须是纯静态 React 项目。

不要使用：

- Node.js 后端
- Express
- 数据库
- API Server
- SSR
- 用户系统

`npm run build` 后生成的 `dist` 文件夹应可以直接部署。

---

# 八、GitHub Pages 支持

项目必须支持部署到 GitHub Pages。

考虑 GitHub Pages 项目地址可能是：

```text
https://用户名.github.io/项目名/
```

因此不要硬编码错误的根路径。

在 Vite 中正确设置：

```javascript
base
```

推荐根据项目名配置，例如：

```javascript
export default defineConfig({
  plugins: [react()],
  base: "/项目名/",
});
```

或者设计成容易修改 `base` 的形式。

必须确保：

- JS 可以正常加载
- CSS 可以正常加载
- MP4 可以正常加载
- 刷新页面不会出现错误

如果视频放在：

```text
public/videos/
```

路径处理也必须兼容 Vite 的 `base`。

不要直接假设网站一定部署在域名根目录 `/`。

优先使用：

```javascript
import.meta.env.BASE_URL
```

拼接视频路径。

例如：

```javascript
const base = import.meta.env.BASE_URL;

const videos = [
  `${base}videos/scene01.mp4`,
  `${base}videos/scene02.mp4`,
];
```

这样同时兼容本地开发和 GitHub Pages。

---

## 九、GitHub Pages 部署配置

提供一种简单可靠的部署方式。

优先使用 GitHub Actions 自动部署。

创建：

```text
.github/workflows/deploy.yml
```

工作流完成：

```text
checkout
↓
setup node
↓
npm install
↓
npm run build
↓
部署 dist 到 GitHub Pages
```

同时在 README 中说明：

1. 将项目上传到 GitHub。
2. 修改 Vite `base` 为仓库名称。
3. 在 GitHub Pages 设置中启用 GitHub Actions。
4. push 到 main。
5. 等待部署完成。
6. 最终通过：

```text
https://用户名.github.io/仓库名/
```

访问。

---

# 十、国内服务器部署支持

项目同时必须能够部署到普通国内静态 Web 服务器。

例如：

```text
Nginx
宝塔
腾讯云
阿里云
华为云
静态网站托管
对象存储 + CDN
```

要求：

```bash
npm run build
```

以后，只需要把：

```text
dist/
```

中的全部内容上传到服务器网站根目录即可。

不要依赖 GitHub 才能播放视频。

如果部署到国内服务器，MP4 文件也一起放在服务器中。

教师访问：

```text
https://你的域名/
```

即可播放。

---

# 十一、Nginx 兼容

因为这个项目只有单页面，不需要复杂 React Router。

如果没有使用 React Router，就不要增加 history fallback 配置需求。

只需要让 Nginx 正常提供：

```text
HTML
JS
CSS
MP4
```

静态文件即可。

如果提供 Nginx 示例配置，保持极简。

同时确保 MP4 支持浏览器 Range 请求，以便教师能够拖动视频进度。

通常 Nginx 默认即可支持静态 MP4 Range 请求。

不要增加视频转码服务器。

---

# 十二、不要增加的功能

严格不要添加：

- 登录
- 注册
- 后端
- 数据库
- 上传视频
- 删除视频
- 修改视频
- 搜索
- 章节目录
- 知识点文字
- 教师说明
- 学生说明
- AI 功能
- 聊天功能
- 弹幕
- 评论
- 收藏
- 下载
- 分享
- 自动生成字幕
- 播放历史
- 学习记录
- 数据统计
- 自动播放下一段
- 自动循环
- 键盘快捷键
- 复杂动画
- 页面进入动画
- 顶部导航
- Footer

不要主动扩展需求。

---

# 十三、代码质量要求

项目结构保持简单：

```text
project/
├── public/
│   └── videos/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── .github/
│   └── workflows/
│       └── deploy.yml
├── index.html
├── package.json
└── vite.config.js
```

如果没有必要，不要继续拆分大量 React Component。

整个页面功能简单，因此允许主要逻辑集中在 `App.jsx`。

代码需要：

- 简洁
- 可直接运行
- 不出现未使用依赖
- 不出现过度抽象
- 不增加状态管理库
- 不增加 React Router
- 不增加 TypeScript，除非项目原本就是 TypeScript

---

# 十四、最终检查

完成后检查：

1. `npm run dev` 可以打开页面。
2. 默认显示第一个视频。
3. 点击底部数字可以正常切换 MP4。
4. 当前片段按钮状态正确。
5. 视频可以播放、暂停、全屏和拖动。
6. 页面没有多余文字。
7. 页面没有多余功能。
8. `npm run build` 成功。
9. `dist` 中包含正确资源。
10. GitHub Pages 子路径下视频可以正常加载。
11. 国内服务器根路径部署可以正常加载。
12. 刷新页面不会影响正常使用。
13. 视频不会被打包进 JavaScript bundle。
14. 直接通过网址即可使用，不需要教师安装任何软件。

最终直接生成完整项目代码和部署配置。
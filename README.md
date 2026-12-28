# kamidesune物语

**爱莉希雅的小小花园。**

在线主页：<https://kami864.github.io/>

题炼子页面：<https://kami864.github.io/kamidesune/>

![kamidesune物语主页预览](preview.jpg)

## 这是什么

这是一个以《崩坏3》角色 **爱莉希雅** 为主题的个人主页。页面采用粉蓝星夜、晶花、花瓣和弯月作为视觉语言，主视觉角色为「真我·人之律者」，并保留了参考个人博客的经典结构：

- 全幅角色首屏 + 悬浮导航
- 波纹过渡到浅色内容区
- 左侧圆形头像、简介、数据与纵向导航
- 右侧置顶卡片、篇章列表和文章式介绍面板
- 移动端自适应

主页上有多处入口可以进入子页面 [题炼](https://kami864.github.io/kamidesune/)：顶部按钮、首屏 CTA、侧栏入口、置顶卡片、页脚和右下角悬浮按钮。

## 文件

```text
index.html              页面内容
styles.css              粉色星夜主题与响应式样式
site.js                 星屑、花瓣、滚动入场
assets/elysia-hero.webp 主视觉角色立绘
assets/elysia-avatar.webp / elysia-card.webp
assets/garden-cover.svg  花园篇章封面
assets/tilian-preview.webp 题炼预览图
assets/og-cover.jpg      社交分享封面
assets/emblem.png        站点徽记
favicon.ico / apple-touch-icon.png
```

页面不需要构建步骤，也不需要 npm 包或外部字体。上传到任意静态托管服务即可运行。

## 题炼

题炼是站点中的学习工具：输入题目、资料或上传 PDF / Word / PPT 等课程文件，就能识别课程并生成自己的题库；如果上传的是题库或题单，会保留原题直接导入。在线静态版支持本地资料出题、文件识别与题单导入、按题型设置出题数量、单选 / 多选 / 判断 / 填空 / 大题（关键词或关键步骤给分）、练习 / 考试、错题本、统计与备份；练习题还会按天点亮在日历上，统计连续练习天数。还可以输入课程名让 AI 生成知识地图并按知识点建库、在已有题库中继续加题、分析课程知识点与薄弱知识点。页面采用 Elysia 主题，并带有点击樱花特效；每次版本更新都会记录在题炼的「更新公告」中。电脑运行题炼本地版时，还可以在同一个 Wi-Fi 下用手机扫码互传题库、答题记录与课程地图；在线版的手机同步页面会说明如何在另一台电脑上准备本地版、安装 Node.js，并通过 `启动题炼.bat` 或 `node server.mjs` 启动。

访问：<https://kami864.github.io/kamidesune/>

## 素材与声明

- 本站为非商业同人主页，与米哈游官方无关。
- 《崩坏3》、爱莉希雅及相关角色、美术素材版权归米哈游所有。
- 页面使用的角色立绘来源：[崩坏3WIKI（BWIKI）· 爱莉希雅](https://wiki.biligame.com/bh3/%E7%88%B1%E8%8E%89%E5%B8%8C%E9%9B%85)。
- 版式参考了 [林月物语](https://anoth3r.top/) 的个人博客首页结构；配色、主题、插画组合、卡片与文案均为本站原创，未复制参考站的个人内容。

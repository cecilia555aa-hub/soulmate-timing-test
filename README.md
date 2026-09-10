# 遇见灵魂伴侣时间测试

一个中文静态趣味测试网站。主题参考“什么时候会遇见灵魂伴侣”类情感测试，但题目、文案、算法、视觉和结果均为独立创作。

## 文件

- `index.html`：页面结构
- `style.css`：视觉样式
- `app.js`：题库、计分逻辑和交互
- `assets/hero-1440.jpg` / `assets/hero-960.jpg`：网站封面图的轻量加载版本
- `assets/hero.png`：原始封面图备份

## 本地打开

直接双击 `index.html` 即可预览。

也可以启动本地服务器：

```bash
python3 -m http.server 8080
```

修改 JavaScript 后可先做语法检查：

```bash
node --check app.js
```

## GitHub Pages

推送到 GitHub 后，在仓库的 `Settings` -> `Pages` 中选择：

- Source: Deploy from a branch
- Branch: main
- Folder: /root

保存后等待部署完成。

项目约束和完整验收清单见 [`AGENTS.md`](./AGENTS.md)。

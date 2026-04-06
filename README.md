# mpeditor Site

<p align="center">
  <strong>mpeditor让公众号文章写作、排版和发布更简单</strong>
</p>

<p align="center">
  写作更顺手，排版更省事，发布更高效。
</p>

`mpeditor-site` 是 `mpeditor` 的官网项目，基于 Vite + React + Tailwind 构建，用于承载产品介绍、下载入口和更新日志。

## 开发

```bash
cp .env.example .env
npm install
npm run dev
```

默认开发地址为 `http://localhost:8080`。

## 构建

```bash
npm run build
```

构建产物输出到 `dist/`。

## 发布目标

- GitHub: 托管源码仓库
- GitHub Pages: 托管静态站点
- 自定义域名: `mp.inshub.cn`

## 推荐发布流程

1. 初始化仓库并推送到 GitHub。
2. 在 GitHub 仓库 `Settings -> Pages` 中将 `Source` 设置为 `GitHub Actions`。
3. 推送到 `main` 分支后，GitHub Actions 会自动执行 `npm ci`、`npm run build` 并发布 `dist/`。
4. 确认仓库根目录的 `CNAME` 文件内容为 `mp.inshub.cn`。
5. 在 DNS 服务商处为子域名 `mp` 添加 `CNAME` 记录，指向 `<your-github-username>.github.io`。

## 域名配置

如果 `mp.inshub.cn` 作为 GitHub Pages 子域名接入，通常配置为：

- Type: `CNAME`
- Name: `mp`
- Value: `<your-github-username>.github.io`

GitHub Pages 启用自定义域名后，仓库工作流会在部署产物中携带 `CNAME` 文件。

## 说明

- 项目内已包含 `vercel.json`，仅保留为通用 SPA 回退配置，不影响 GitHub Pages 发布。
- 项目根目录新增了 `.github/workflows/deploy.yml` 与 `CNAME`，参照 `Echoes` 的发布方式。
- 当前已提供 `/changelog` 页面，可直接用于线上访问和后续更新记录。

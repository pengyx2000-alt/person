# Showstopper｜GEO 作品站

这是 Showstopper 的个人 GEO（生成式引擎优化）作品站。页面使用 Astro 生成静态 HTML，正文不依赖浏览器脚本才能出现。

本仓库目前只包含可本地预览的站点源码。正式网站地址还没有确定，因此站内的网站地址保持为「待填写」。邮箱和 X 账号已经写在关于页和联系页。

## 本地预览

需要 Node.js 22 或更高版本。

```sh
npm install
npm run dev
```

开发服务器默认地址是 `http://localhost:4321/`。

如果要先构建再预览静态结果：

```sh
npm run build
npm run preview
```

构建产物在 `dist/`。

## 路径说明

本地预览和自定义域名默认使用网站根路径 `/`。

如果以后发布到 GitHub 项目页，例如 `https://<username>.github.io/<repo>/`，构建时需要设置：

```sh
SITE_URL=https://<username>.github.io BASE_PATH=/<repo>/ npm run build
```

仓库里的 GitHub Actions 会在真正推到 GitHub 后，按实际仓库名自动判断根路径还是项目路径。自定义域名可以在仓库 Variables 里设置 `SITE_URL`。

在正式网址确定之前，页面使用相对链接，不写 canonical 绝对地址。

## 发布到 GitHub Pages 之前还需要做的事

1. 在你自己的 GitHub 账号下新建一个仓库。不要使用猜测的用户名或仓库名。
2. 把本仓库的代码推到该 GitHub 仓库的 `main` 分支。
3. 打开 GitHub 仓库的 Settings → Pages，将 Source 设为 GitHub Actions。
4. 确认 `.github/workflows/deploy.yml` 已经在 `main` 上运行成功。
5. 用实际生成的 GitHub Pages 地址替换站内所有「待填写」的网站地址。
6. 站点可公开访问后，再提交 Google Search Console。

如果仓库名是 `<username>.github.io`，站点会发布在域名根路径。其他仓库名会发布在 `/<repo>/` 路径下。

## 内容说明

- 作者名统一为 Showstopper
- `/process/` 是企业 GEO 服务流程
- `/cases/` 分成拆解案例和服务案例
- 正式网站地址在发布前保持「待填写」

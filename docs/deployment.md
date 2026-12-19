# 部署与本地验证

## 目录约定

- `public/`：网站的静态文件，也是 Nginx 的网页根目录。
- `public/partials/site-footer.html`：所有页面共用的页脚片段，包含 ICP 备案和公安备案占位信息。
- `deploy/nginx/personal-site.local.conf`：本机验证用的 Nginx 配置。
- `deploy/nginx/personal-site.conf`：云服务器部署用的 Nginx 站点模板。
- `docs/`：开发进度、变更日志和部署说明，不对外提供访问。

页面不再直接写页脚，而是在页脚位置引入公共片段：

```html
<!--# include virtual="/partials/site-footer.html" -->
```

Nginx 配置开启了 `ssi on;`，返回页面时会把片段展开为完整 `<footer>`。以后新增页面时在页脚位置写上这一行即可获得相同的页脚和备案栏；修改备案号只需编辑 `public/partials/site-footer.html`，把 `京ICP备XXXXXXXX号-1`、`京公网安备 XXXXXXXXXXXXXX号` 替换为真实备案号，公安备案链接中的 `code` 参数需与备案号数字一致。页脚样式在 `public/assets/css/main.css` 的 `.site-footer__beian`。

## 快速预览

不启动 Nginx 时，可以直接用浏览器打开 `public/index.html` 查看页面和样式。这种方式适合快速调整文案和视觉，但不能验证 HTTP 状态码、响应类型和 Nginx 配置。页脚通过 Nginx SSI 引入，直接打开 `file://` 时不会渲染页脚。学习笔记页面需要读取 `.md` 和 `index.json`，不能直接用 `file://` 打开，必须通过本地 Nginx 访问。

## 本地 Nginx 验证（Ubuntu）

本地配置只监听 `127.0.0.1:8080`，不会修改系统 Nginx 的默认站点。配置文件中的 `root public` 会相对于 Nginx 的路径前缀解析，因此下面的命令需要从项目根目录执行，并通过 `-p "$PWD/"` 把项目根目录设为前缀。

### 1. 安装 Nginx

先检查是否已经安装：

```bash
nginx -v
```

如果提示找不到命令，在 Ubuntu 上安装：

```bash
sudo apt update
sudo apt install -y nginx
```

安装 Nginx 只是本地验证手段，不是项目运行依赖。

### 2. 创建运行时目录

```bash
mkdir -p /tmp/personal-site-nginx
```

PID、访问日志、错误日志和 Nginx 临时文件都放在这个目录，避免在项目中产生运行文件。

### 3. 检查配置

在项目根目录执行：

```bash
nginx -t -p "$PWD/" -c "$PWD/deploy/nginx/personal-site.local.conf"
```

预期看到配置语法检查成功。

### 4. 启动并访问

```bash
nginx -p "$PWD/" -c "$PWD/deploy/nginx/personal-site.local.conf"
```

浏览器打开 <http://127.0.0.1:8080/>，应看到首页。可以在开发者工具的 Network 面板确认：

- `/` 返回 `200`，类型为 `text/html`。
- `/assets/css/main.css` 返回 `200`，类型为 `text/css`。
- 任意不存在的路径（例如 `/not-found`）返回 `404`。
- `/`、`/notes/index.html`、`/notes/note.html` 的 HTML 中包含展开后的完整页脚（`.site-footer__beian` 和备案占位信息），且不出现 `include virtual` 指令原文。

如果 8080 端口已被占用，修改 `personal-site.local.conf` 中的 `listen` 端口，并访问对应端口。

### 5. 停止本地 Nginx

```bash
nginx -p "$PWD/" -c "$PWD/deploy/nginx/personal-site.local.conf" -s quit
```

如果启动失败，查看错误日志：

```bash
less /tmp/personal-site-nginx/error.log
```

## 云服务器部署（Ubuntu + Nginx，Git 拉取流程）

以下步骤以 Ubuntu 服务器可以访问 GitHub 且域名已经解析到服务器 IP 为前提。本项目是纯静态站点，不需要 Node.js、Python 或其他构建环境。

### 1. 推送代码到 GitHub

在本地项目根目录，把需要部署的提交推送到 GitHub 仓库的 `main` 分支：

```bash
git push origin main
```

服务器拉取的是整个仓库，Nginx 的网页根目录指向仓库内的 `public/`，因此 `docs/` 和 `deploy/` 不会被对外提供访问。

### 2. 在服务器安装 Nginx 和 Git

登录服务器后执行：

```bash
sudo apt update
sudo apt install -y nginx git
```

### 3. 首次拉取代码

```bash
sudo git clone https://github.com/CirnoOS/zero-to-tech.git /var/www/personal-site
```

如果仓库是私有的，改用 SSH 地址（需要先在服务器配置 GitHub Deploy Key）：

```bash
sudo git clone git@github.com:CirnoOS/zero-to-tech.git /var/www/personal-site
```

### 4. 安装并启用站点配置

```bash
sudo cp /var/www/personal-site/deploy/nginx/personal-site.conf /etc/nginx/sites-available/personal-site
sudoedit /etc/nginx/sites-available/personal-site
```

把 `server_name` 中的 `example.com www.example.com` 改成实际域名。然后启用站点：

```bash
sudo ln -s /etc/nginx/sites-available/personal-site /etc/nginx/sites-enabled/personal-site
```

如果这是服务器上唯一的网站，可以停用 Nginx 默认欢迎页，避免通过服务器 IP 访问时仍然看到默认页面：

```bash
sudo rm -f /etc/nginx/sites-enabled/default
```

### 5. 检查并重载 Nginx

```bash
sudo nginx -t
sudo systemctl reload nginx
```

只有 `nginx -t` 成功后才重载。站点配置中的 `ssi on;` 负责展开页脚片段，更新配置时不要删除。随后通过域名访问站点，确认首页和 CSS 都能正常加载，页脚显示备案信息。

### 6. 后续更新

本地推送新提交到 GitHub 后，在服务器执行：

```bash
sudo git -C /var/www/personal-site pull --ff-only
```

静态文件更新后立即生效，不需要重载 Nginx。如果本次更新包含 `deploy/nginx/` 下的配置变更，则需要重新复制站点配置，并重新执行 `sudo nginx -t` 和 `sudo systemctl reload nginx`。

当前阶段只提供 HTTP 80 端口配置；域名正式启用后，HTTPS 证书和跳转应在后续部署步骤中单独配置。

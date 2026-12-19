# 部署与本地验证

## 目录约定

- `public/`：网站的静态文件，也是 Nginx 的网页根目录。
- `deploy/nginx/personal-site.local.conf`：本机验证用的 Nginx 配置。
- `deploy/nginx/personal-site.conf`：云服务器部署用的 Nginx 站点模板。
- `deploy/nginx/beian.conf.example`：备案栏注入配置示例（占位备案号）；真实备案号配置保存在本地或服务器，不提交到 Git。
- `docs/`：开发进度、变更日志和部署说明，不对外提供访问。

## 快速预览

不启动 Nginx 时，可以直接用浏览器打开 `public/index.html` 查看页面和样式。这种方式适合快速调整文案和视觉，但不能验证 HTTP 状态码、响应类型和 Nginx 配置。学习笔记页面需要读取 `.md` 和 `index.json`，不能直接用 `file://` 打开，必须通过本地 Nginx 访问。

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

### 3. 生成本地备案栏配置

本地 Nginx 配置会加载 `deploy/nginx/beian.local.conf`，通过 `sub_filter` 在所有页面的 `</footer>` 前统一注入备案栏。首次验证前从示例复制：

```bash
cp deploy/nginx/beian.conf.example deploy/nginx/beian.local.conf
```

示例使用占位备案号，本地验证可以直接使用；需要查看真实备案号时编辑 `deploy/nginx/beian.local.conf`。该文件已加入 `.gitignore`，不会提交到 Git。

### 4. 检查配置

在项目根目录执行：

```bash
nginx -t -p "$PWD/" -c "$PWD/deploy/nginx/personal-site.local.conf"
```

预期看到配置语法检查成功。

### 5. 启动并访问

```bash
nginx -p "$PWD/" -c "$PWD/deploy/nginx/personal-site.local.conf"
```

浏览器打开 <http://127.0.0.1:8080/>，应看到首页。可以在开发者工具的 Network 面板确认：

- `/` 返回 `200`，类型为 `text/html`。
- `/assets/css/main.css` 返回 `200`，类型为 `text/css`。
- 任意不存在的路径（例如 `/not-found`）返回 `404`。
- `/`、`/notes/index.html`、`/notes/note.html` 的页脚都包含备案栏。

如果 8080 端口已被占用，修改 `personal-site.local.conf` 中的 `listen` 端口，并访问对应端口。

### 6. 停止本地 Nginx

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

站点配置会通过 `include /etc/nginx/snippets/personal-site-beian.conf;` 注入备案栏。先创建服务器专用的备案配置文件并填写真实备案号：

```bash
sudo mkdir -p /etc/nginx/snippets
sudo cp /var/www/personal-site/deploy/nginx/beian.conf.example /etc/nginx/snippets/personal-site-beian.conf
sudoedit /etc/nginx/snippets/personal-site-beian.conf
```

该文件只保存在服务器上，不提交到 Git。然后复制站点配置：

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

只有 `nginx -t` 成功后才重载。随后通过域名访问站点，确认首页和 CSS 都能正常加载。

### 6. 后续更新

本地推送新提交到 GitHub 后，在服务器执行：

```bash
sudo git -C /var/www/personal-site pull --ff-only
```

静态文件更新后立即生效，不需要重载 Nginx。如果本次更新包含 `deploy/nginx/` 下的配置变更，则需要重新复制站点配置，并重新执行 `sudo nginx -t` 和 `sudo systemctl reload nginx`。

当前阶段只提供 HTTP 80 端口配置；域名正式启用后，HTTPS 证书和跳转应在后续部署步骤中单独配置。

备案栏注入使用 Nginx `sub_filter`，它不会处理已经压缩的响应。当前配置未开启 gzip；如果后续为 `text/html` 开启 gzip，需要关闭 HTML 压缩或改用其他注入方式，否则页面 HTML 中不会出现备案栏。

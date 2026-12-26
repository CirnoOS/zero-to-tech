# 部署与本地验证

## 目录约定

- `index.html`、`notes/index.html`、`notes/note.html`：Vite 多页入口页面。
- `src/`：参与 Vite 构建的 JS 和 CSS（`src/main.js` 引入 `src/assets/css/main.css`，`src/notes.js` 处理笔记页面）。
- `public/`：Vite 的 publicDir，不会经过构建处理，开发时直接提供访问，构建时原样复制到 `dist/` 根目录。笔记内容（`public/notes/`）、图片（`public/assets/images/`）、本地 vendor 库（marked、KaTeX）和页脚片段（`public/partials/site-footer.html`）都放在这里。
- `vite.config.js`：Vite 配置，声明三个 HTML 入口。
- `deploy/nginx/personal-site.local.conf`：本机验证用的 Nginx 配置。
- `deploy/nginx/personal-site.conf`：云服务器部署用的 Nginx 站点模板。
- `docs/`：开发进度、变更日志和部署说明，不对外提供访问。

构建产物输出到 `dist/`，它是 Nginx 的网页根目录。`dist/` 和 `node_modules/` 已被 `.gitignore` 忽略，不提交到仓库。

页脚不再直接写在各页面中，而是在页脚位置引入公共片段：

```html
<!--# include virtual="/partials/site-footer.html" -->
```

Nginx 配置开启了 `ssi on;`，返回页面时会把片段展开为完整 `<footer>`。以后新增页面时在页脚位置写上这一行即可获得相同的页脚和备案栏；修改备案号只需编辑 `public/partials/site-footer.html`，把 `京ICP备XXXXXXXX号-1`、`京公网安备 XXXXXXXXXXXXXX号` 替换为真实备案号，公安备案链接中的 `code` 参数需与备案号数字一致。页脚样式在 `src/assets/css/main.css` 的 `.site-footer__beian`。

## 本地开发

需要 Node.js `^20.19.0 || >=22.12.0`（Vite 8 的要求）。

```bash
npm install
npm run dev
```

浏览器打开终端输出的地址（默认 <http://localhost:5173/>），常用页面：

- 首页：<http://localhost:5173/>
- 笔记列表：<http://localhost:5173/notes/>
- 笔记详情示例：<http://localhost:5173/notes/note.html?file=linux%2FVim.md>

修改 `src/`、HTML 和 CSS 后开发服务器会热更新；修改 `public/` 下的笔记文件后刷新页面即可。页脚通过 Nginx SSI 展开，`npm run dev` 只会在页面中保留 SSI 指令注释、不显示页脚，这是预期行为；需要检查页脚时使用下面的构建 + Nginx 流程。

## 构建与预览

```bash
npm run build     # 输出到 dist/
npm run preview   # 本地预览 dist/，默认 http://localhost:4173/
```

`npm run preview` 只用于快速确认构建产物，同样不处理 SSI，页脚不会显示。

## 本地 Nginx 验证（Ubuntu）

本地配置只监听 `127.0.0.1:8080`，不会修改系统 Nginx 的默认站点。配置文件中的 `root dist` 会相对于 Nginx 的路径前缀解析，因此下面的命令需要从项目根目录执行，并通过 `-p "$PWD/"` 把项目根目录设为前缀。验证前先执行 `npm run build` 生成最新的 `dist/`。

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
- 首页 HTML 中引用的 `/assets/main-<hash>.css` 返回 `200`，类型为 `text/css`。
- 任意不存在的路径（例如 `/not-found`）返回 `404`。
- `/`、`/notes/index.html`、`/notes/note.html` 的 HTML 中包含展开后的完整页脚（`.site-footer__beian` 和备案占位信息），且不出现 `include virtual` 指令原文。

如果 8080 端口已被占用，修改 `personal-site.local.conf` 中的 `listen` 端口，并访问对应端口。修改源码后需要重新执行 `npm run build`，Nginx 无需重启。

### 5. 停止本地 Nginx

```bash
nginx -p "$PWD/" -c "$PWD/deploy/nginx/personal-site.local.conf" -s quit
```

如果启动失败，查看错误日志：

```bash
less /tmp/personal-site-nginx/error.log
```

## 云服务器部署（Ubuntu + Nginx，Git 拉取流程）

以下步骤以 Ubuntu 服务器可以访问 GitHub 且域名已经解析到服务器 IP 为前提。构建产物是纯静态文件，但服务器需要 Node.js 和 npm 执行构建。

### 1. 推送代码到 GitHub

在本地项目根目录，把需要部署的提交推送到 GitHub 仓库的 `main` 分支：

```bash
git push origin main
```

服务器拉取的是整个仓库，Nginx 的网页根目录指向仓库内的 `dist/`，因此 `docs/`、`deploy/`、`src/` 和 `public/` 不会被对外提供访问。

### 2. 在服务器安装 Nginx、Git 和 Node.js

登录服务器后执行：

```bash
sudo apt update
sudo apt install -y nginx git
```

Ubuntu 24.04 自带的 `nodejs` 是 18，不满足 Vite 8 要求的 `^20.19.0 || >=22.12.0`。可以用 NodeSource 安装 Node.js 24 LTS：

```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt install -y nodejs
node -v
npm -v
```

### 3. 首次拉取代码

```bash
sudo git clone https://github.com/CirnoOS/zero-to-tech.git /var/www/personal-site
```

如果仓库是私有的，改用 SSH 地址（需要先在服务器配置 GitHub Deploy Key）：

```bash
sudo git clone git@github.com:CirnoOS/zero-to-tech.git /var/www/personal-site
```

### 4. 安装依赖并构建

```bash
cd /var/www/personal-site
sudo npm ci
sudo npm run build
```

`npm ci` 按 `package-lock.json` 安装锁定版本，`npm run build` 生成 `/var/www/personal-site/dist/`。`dist/` 和 `node_modules/` 不在 Git 中，必须在服务器上执行构建。

### 5. 准备 SSL 证书并安装站点配置

站点模板包含两个 `server` 块：80 端口统一 `301` 跳转到 HTTPS，443 端口加载证书并提供站点。先把证书文件放到服务器上的固定目录（如果证书已经由 certbot 管理在 `/etc/letsencrypt/live/<域名>/`，可直接使用下面的 `config` 中的对应路径，跳过复制）：

```bash
sudo mkdir -p /etc/nginx/ssl
sudo cp /path/to/fullchain.pem /etc/nginx/ssl/fullchain.pem
sudo cp /path/to/privkey.pem /etc/nginx/ssl/privkey.pem
sudo chmod 600 /etc/nginx/ssl/privkey.pem
```

`fullchain.pem` 是包含服务器证书和中间证书的完整证书链（云厂商下载的 `.pem` 或 `.crt` 通常就是它），`privkey.pem` 是对应的私钥（通常是 `.key` 文件）。文件名不同时，下面修改配置里的路径即可。

复制站点配置并编辑：

```bash
sudo cp /var/www/personal-site/deploy/nginx/personal-site.conf /etc/nginx/sites-available/personal-site
sudoedit /etc/nginx/sites-available/personal-site
```

需要检查以下几处：

- 两个 `server` 块里的 `server_name` 都要把 `example.com www.example.com` 改成实际域名。
- 443 端口块里的 `ssl_certificate` 和 `ssl_certificate_key` 改为服务器上证书和私钥的实际路径。
- `root` 已指向 `/var/www/personal-site/dist`，请确认不要改回 `public`；`ssi on;` 也不能删除。

然后启用站点：

```bash
sudo ln -s /etc/nginx/sites-available/personal-site /etc/nginx/sites-enabled/personal-site
```

如果这是服务器上唯一的网站，可以停用 Nginx 默认欢迎页，避免通过服务器 IP 访问时仍然看到默认页面：

```bash
sudo rm -f /etc/nginx/sites-enabled/default
```

### 6. 开放端口、检查并重载 Nginx

云服务器的安全组 / 防火墙需要放行 TCP 80 和 443（80 用于跳转到 HTTPS，443 用于 HTTPS 访问）。如果服务器启用了 UFW：

```bash
sudo ufw status
sudo ufw allow 'Nginx Full'
```

检查配置并重载：

```bash
sudo nginx -t
sudo systemctl reload nginx
```

只有 `nginx -t` 成功后才重载。站点配置中的 `ssi on;` 负责展开页脚片段，更新配置时不要删除。随后用 `curl` 验证跳转和证书：

```bash
curl -I http://example.com          # 应返回 301，Location 指向 https://example.com/
curl -I https://example.com         # 应返回 200
curl -I https://www.example.com
```

再用浏览器打开 `https://` 域名，确认地址栏显示安全锁、首页和 CSS 正常加载、页脚显示备案信息。证书快过期或更换证书后，替换 `/etc/nginx/ssl/` 下的文件，再执行 `sudo nginx -t` 和 `sudo systemctl reload nginx` 使其生效。

### 7. 后续更新

本地推送新提交到 GitHub 后，在服务器执行：

```bash
cd /var/www/personal-site
sudo git pull --ff-only
sudo npm ci
sudo npm run build
```

重新构建后静态文件立即更新，不需要重载 Nginx。如果本次更新包含 `deploy/nginx/` 下的配置变更，则需要重新复制站点配置，并重新执行 `sudo nginx -t` 和 `sudo systemctl reload nginx`。

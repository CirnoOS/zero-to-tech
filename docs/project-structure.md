# 项目目录结构

本项目是 Vite (vanilla) 多页应用（MPA）。页面入口 HTML 放在仓库根目录或对应模块目录下；参与构建的 JS、CSS 放在 `src/`；笔记内容、图片和本地第三方库放在 `public/`，构建时原样复制；`deploy/` 存放 Nginx 配置，`docs/` 存放项目文档。`npm run build` 后输出到 `dist/`，作为 Nginx 的网页根目录。

## 目录树

```text
zero-to-tech/
├── index.html                      首页入口
├── notes/
│   ├── index.html                  学习笔记列表页入口
│   └── note.html                   学习笔记详情页入口
├── works/
│   ├── index.html                  个人作品列表页入口
│   └── poem-puzzle/
│       └── index.html              作品「诗词拼句」页面入口
├── src/
│   ├── main.js                     全站公共脚本（首页日期、每日诗词、日历，以及顶部头像菜单）
│   ├── notes.js                    学习笔记列表与详情渲染脚本
│   ├── poem-puzzle.js              「诗词拼句」游戏逻辑与内置诗词题库
│   └── assets/
│       └── css/
│           ├── main.css            全站公共样式（变量、页头、页脚、首页、笔记、作品列表）
│           └── poem-puzzle.css     「诗词拼句」页面专属样式
├── public/                         Vite publicDir，构建时原样复制到 dist/
│   ├── favicon.png                 站点图标
│   ├── partials/
│   │   └── site-footer.html        公共页脚片段，由 Nginx SSI 引入
│   ├── assets/
│   │   ├── images/                 站点图片（头像 cirno.jpg、公安备案图标 beian-icon.png）
│   │   ├── js/vendor/              本地第三方 JS（marked.min.js）
│   │   └── vendor/katex/           本地 KaTeX（katex.min.css、katex.min.js、fonts/）
│   └── notes/
│       ├── index.json              笔记分类与笔记清单
│       ├── attachments/            笔记图片
│       ├── linux/                  Linux 分类 Markdown 笔记
│       ├── python/                 Python 分类 Markdown 笔记
│       ├── tools/                  工具分类 Markdown 笔记
│       └── other/                  其他分类 Markdown 笔记
├── deploy/
│   └── nginx/
│       ├── personal-site.conf      云服务器 Nginx 站点模板
│       └── personal-site.local.conf 本地验证用 Nginx 配置
├── docs/
│   ├── development-progress.md     当前开发进度
│   ├── changelog.md                变更日志
│   ├── deployment.md               本地开发、构建、部署与本地 Nginx 验证说明
│   ├── notes-guide.md              学习笔记的维护与新增说明
│   └── project-structure.md        本文件：项目目录结构说明
├── .gitignore                      忽略 node_modules、dist 和本地协作文件
├── AGENTS.md                       本地项目协作说明（被 .gitignore 忽略，不提交）
├── README.md                       项目简介
├── package.json                    npm 脚本（dev / build / preview）与依赖
├── package-lock.json               依赖版本锁定
└── vite.config.js                  Vite 配置与多页入口声明
```

## 页面入口与代码对应关系

每个页面是一个独立的 HTML 入口，通过 `<script type="module">` 引入对应脚本，脚本再引入所需 CSS。

| 页面 | HTML 入口 | 脚本 | 样式 |
| --- | --- | --- | --- |
| 首页 | `index.html` | `src/main.js` | `src/assets/css/main.css` |
| 学习笔记列表 | `notes/index.html` | `src/main.js`、`src/notes.js` | `src/assets/css/main.css` |
| 学习笔记详情 | `notes/note.html` | `src/main.js`、`src/notes.js`，以及本地 marked、KaTeX | `src/assets/css/main.css`、本地 KaTeX 样式 |
| 个人作品列表 | `works/index.html` | `src/main.js` | `src/assets/css/main.css` |
| 诗词拼句 | `works/poem-puzzle/index.html` | `src/main.js`、`src/poem-puzzle.js` | `src/assets/css/main.css`、`src/assets/css/poem-puzzle.css` |

`vite.config.js` 的 `build.rolldownOptions.input` 中登记了 5 个 HTML 入口：`home`、`notes`、`note`、`works`、`poemPuzzle`。新增页面时，除了创建 HTML 文件，还需要在这里登记入口，构建后才会输出到 `dist/` 的对应目录。

## 各目录说明

### `src/`

参与 Vite 构建的源代码。`main.js` 在所有页面加载，负责全局样式引入、顶部头像菜单等公共行为，以及仅首页使用的日期、每日诗词和日历渲染；`notes.js` 只被笔记页面加载；`poem-puzzle.js` 只被「诗词拼句」页面加载，并导入自己的 CSS。样式变量（颜色、字体、纸面背景等）集中在 `main.css` 的 `:root` 中，各页面复用。

### `public/`

不经过构建处理的静态资源，开发时直接访问，构建时原样复制到 `dist/` 根目录，因此页面中以 `/` 开头的绝对路径引用（如 `/assets/images/cirno.jpg`、`/assets/vendor/katex/katex.min.css`、`/partials/site-footer.html`）。

- `notes/`：笔记内容与图片，维护方式见 [notes-guide.md](notes-guide.md)。
- `assets/js/vendor/`、`assets/vendor/katex/`：本地引入的第三方库，不依赖外部 CDN。
- `partials/site-footer.html`：全站统一页脚模板，页面中通过 `<!--# include virtual="/partials/site-footer.html" -->` 引入，由 Nginx SSI 展开。本地 `npm run dev` / `npm run preview` 不处理 SSI，因此页脚不会显示，属于预期行为。

### `deploy/`

Nginx 配置。`personal-site.local.conf` 用于本地构建后的访问验证；`personal-site.conf` 用于云服务器部署，网页根目录指向 `dist/`。完整流程见 [deployment.md](deployment.md)。

### `docs/`

项目文档，不参与构建，也不会被部署到线上：

- `development-progress.md`：当前开发模块、已完成清单和待开发事项。
- `changelog.md`：每次开发或修改的简要变更记录。
- `deployment.md`：环境要求、本地开发、构建、Nginx 验证和云服务器部署步骤。
- `notes-guide.md`：笔记目录约定、Markdown 支持范围、图片与公式写法、新增笔记步骤。
- `project-structure.md`：项目目录结构与各文件用途。

### 构建与生成目录

以下目录由工具生成，已在 `.gitignore` 中忽略，不提交到仓库：

- `node_modules/`：`npm install` 安装的依赖。
- `dist/`：`npm run build` 的产物，包括各页面 HTML、带哈希的 JS/CSS 资源，以及从 `public/` 复制来的全部文件。

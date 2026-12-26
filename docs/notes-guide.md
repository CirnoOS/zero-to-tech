# 学习笔记维护说明

笔记模块的页面由 Vite 构建：列表页和详情页在浏览器中读取 `index.json` 与 Markdown 文件，用本地引入的 `marked` 渲染，公式用本地 KaTeX 渲染。笔记内容文件位于 `public/notes/`，构建时原样复制到 `dist/notes/`。

## 目录结构

```
notes/                      页面入口（Vite 多页入口）
  index.html                学习笔记列表页
  note.html                 笔记详情页（note.html?file=分类/文件名.md）
public/notes/               笔记内容，构建时原样复制到 dist/notes/
  index.json                分类与笔记索引
  tools/                    工具
  python/                   Python
  linux/                    Linux
  other/                    其他
  attachments/              笔记图片
```

分类与目录的对应关系以及页面显示的分类名都在 `public/notes/index.json` 中维护。

## 新增一篇笔记

1. 把 Markdown 文件放到对应分类目录，例如 `public/notes/tools/new-note.md`。
2. 在 `public/notes/index.json` 对应分类的 `notes` 数组里添加一条记录：

   ```json
   { "title": "页面显示的标题", "file": "tools/new-note.md" }
   ```

3. 开发服务器下刷新页面即可看到；构建产物需要重新执行 `npm run build`。

`file` 是相对 `public/notes/` 的路径，必须和实际文件名完全一致（包括大小写和全角/半角符号）。

## 笔记中的图片

图片文件统一放到 `public/notes/attachments/`，两种写法都支持：

- Obsidian 嵌入：`![[图片名.png]]`，指定宽度写 `![[图片名.png|300]]`
- 标准 Markdown：`![说明](attachments/图片名.png)`

统一用文件名引用即可，不需要写相对目录。图片会被一并提交到仓库，部署后可直接访问。

## 支持的内容

标题、段落、列表、引用、代码块、行内代码、表格、链接、分隔线、图片以及 GFM 任务列表。浏览器端渲染时开启了 `breaks: true`，单个换行会显示为换行，与 Obsidian 的阅读习惯一致。

## 数学公式

详情页使用本地 KaTeX（`public/assets/vendor/katex/`）渲染 LaTeX，支持以下写法：

- 行内公式：`$...$` 或 `\(...\)`
- 块级公式：`$$...$$` 或 `\[...\]`，`$$` 可以跨多行，支持 `aligned` 等环境

代码块和行内代码中的 `$`、`\(` 等符号不会被当成公式。渲染失败时 KaTeX 会显示红色错误提示；如果公式需要转义美元符号，写 `\$`。

## 本地预览

笔记页通过 `fetch` 读取 `.md` 文件，不能直接用 `file://` 打开。开发时执行 `npm run dev`，然后打开（启动方式见 [deployment.md](deployment.md) 的“本地开发”部分）：

- 列表页：<http://localhost:5173/notes/>
- 详情页示例：<http://localhost:5173/notes/note.html?file=linux%2FVim.md>

需要验证本地 Nginx 时，先执行 `npm run build`，再按 deployment.md 的“本地 Nginx 验证”启动，访问 <http://127.0.0.1:8080/notes/>。

## 部署更新

本地提交并推送到 GitHub 后，在服务器执行 `git pull`、`npm ci` 和 `npm run build` 即可生效，不需要重载 Nginx，步骤见 [deployment.md](deployment.md) 的“后续更新”。

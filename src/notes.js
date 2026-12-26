(() => {
  const listRoot = document.querySelector("#notes-categories");
  const contentRoot = document.querySelector("#note-content");

  if (!listRoot && !contentRoot) return;

  const createStatus = (text) => {
    const paragraph = document.createElement("p");
    paragraph.className = "notes-status";
    paragraph.textContent = text;
    return paragraph;
  };

  const fetchIndex = async () => {
    const response = await fetch("index.json", { cache: "no-cache" });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
  };

  if (listRoot) {
    const renderList = (data) => {
      const fragment = document.createDocumentFragment();

      (data.categories || []).forEach((category) => {
        const notes = Array.isArray(category.notes) ? category.notes : [];
        const section = document.createElement("section");
        section.className = "notes-category";
        section.setAttribute("aria-labelledby", `category-${category.id}`);

        const header = document.createElement("div");
        header.className = "section-header";

        const heading = document.createElement("h2");
        heading.id = `category-${category.id}`;
        heading.textContent = category.name;

        const count = document.createElement("p");
        count.textContent = `${notes.length} 篇`;

        header.append(heading, count);
        section.appendChild(header);

        const board = document.createElement("div");
        board.className = "notes-category__board";

        if (notes.length === 0) {
          const empty = createStatus("暂无笔记");
          empty.classList.add("notes-empty");
          board.appendChild(empty);
        } else {
          const list = document.createElement("ol");
          list.className = "notes-list";
          list.setAttribute("role", "list");

          notes.forEach((note, index) => {
            const item = document.createElement("li");
            item.className = "notes-list__item";

            const link = document.createElement("a");
            link.className = "notes-list__link";
            link.href = `note.html?file=${encodeURIComponent(note.file)}`;

            const number = document.createElement("span");
            number.className = "notes-list__index";
            number.setAttribute("aria-hidden", "true");
            number.textContent = String(index + 1).padStart(2, "0");

            const title = document.createElement("span");
            title.className = "notes-list__title";
            title.textContent = note.title;

            const arrow = document.createElement("span");
            arrow.className = "notes-list__arrow";
            arrow.setAttribute("aria-hidden", "true");
            arrow.textContent = "→";

            link.append(number, title, arrow);
            item.appendChild(link);
            list.appendChild(item);
          });

          board.appendChild(list);
        }

        section.appendChild(board);
        fragment.appendChild(section);
      });

      listRoot.replaceChildren(fragment);
    };

    fetchIndex()
      .then(renderList)
      .catch(() => {
        listRoot.replaceChildren(createStatus("加载笔记列表失败，请稍后再试。"));
      });
  }

  if (contentRoot) {
    const header = document.querySelector("#note-header");
    const titleElement = document.querySelector("#note-title");
    const categoryElement = document.querySelector("#note-category");

    const showMessage = (text, withBackLink = false) => {
      const paragraph = createStatus(text);

      if (withBackLink) {
        const link = document.createElement("a");
        link.href = "index.html";
        link.textContent = "返回学习笔记列表";
        paragraph.append(" ", link);
      }

      contentRoot.replaceChildren(paragraph);
      header.hidden = true;
    };

    const escapeHtml = (value) =>
      String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const encodePath = (path) =>
      path
        .split("/")
        .map((segment) => encodeURIComponent(segment))
        .join("/");

    const isExternal = (path) => /^(?:[a-z][a-z0-9+.-]*:|\/\/|\/|#)/i.test(path);

    const buildImageHtml = (rawPath, alt, width) => {
      let path = rawPath.replace(/^\.\//, "");

      if (!path.startsWith("attachments/")) {
        path = `attachments/${path}`;
      }

      const widthAttribute = width ? ` width="${width}"` : "";

      return `<img src="${escapeHtml(encodePath(path))}" alt="${escapeHtml(alt)}"${widthAttribute}>`;
    };

    const transformChunk = (chunk) => {
      let result = chunk.replace(
        /!\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
        (match, rawTarget, rawParam) => {
          const target = rawTarget.trim();
          if (!target) return match;

          let alt = "";
          let width = "";

          if (rawParam) {
            const param = rawParam.trim();
            if (/^\d+$/.test(param)) {
              width = param;
            } else if (/^\d+x\d+$/i.test(param)) {
              width = param.split(/x/i)[0];
            } else {
              alt = param;
            }
          }

          if (isExternal(target)) {
            const widthAttribute = width ? ` width="${width}"` : "";
            return `<img src="${escapeHtml(target)}" alt="${escapeHtml(alt)}"${widthAttribute}>`;
          }

          return buildImageHtml(target, alt, width);
        }
      );

      result = result.replace(
        /!\[([^\]]*)\]\(([^)\n]+)\)/g,
        (match, alt, rawDestination) => {
          let destination = rawDestination.trim();
          let title = "";

          const titled = destination.match(/^(\S+)\s+(?:"([^"]*)"|'([^']*)')$/);
          if (titled) {
            destination = titled[1];
            title = titled[2] ?? titled[3] ?? "";
          }

          if (destination.startsWith("<") && destination.endsWith(">")) {
            destination = destination.slice(1, -1);
          }

          if (isExternal(destination) || destination.startsWith("data:")) {
            return match;
          }

          let path = destination.replace(/^\.\//, "");
          if (!path.startsWith("attachments/")) {
            path = `attachments/${path}`;
          }

          const titleAttribute = title ? ` title="${escapeHtml(title)}"` : "";

          return `<img src="${escapeHtml(encodePath(path))}" alt="${escapeHtml(alt)}"${titleAttribute}>`;
        }
      );

      return result;
    };

    const preprocessMarkdown = (markdown) => {
      const mathHtml = [];

      const renderMath = (tex, displayMode) => {
        if (typeof window.katex === "undefined") return null;

        try {
          const html = window.katex.renderToString(tex, {
            displayMode,
            throwOnError: false,
            strict: "ignore",
          });
          const wrapped = displayMode
            ? `<span class="math-block">${html}</span>`
            : html;
          const index = mathHtml.push(wrapped) - 1;
          return `KATEXPLACEHOLDER${index}X`;
        } catch (error) {
          return null;
        }
      };

      const transformMath = (chunk) => {
        let result = chunk;

        result = result.replace(
          /(?<!\\)\$\$([\s\S]+?)(?<!\\)\$\$/g,
          (match, tex) => renderMath(tex.trim(), true) ?? match
        );

        result = result.replace(
          /(?<!\\)\\\[([\s\S]+?)(?<!\\)\\\]/g,
          (match, tex) => renderMath(tex.trim(), true) ?? match
        );

        result = result.replace(
          /(?<!\\)\\\(([^\n]+?)(?<!\\)\\\)/g,
          (match, tex) => renderMath(tex, false) ?? match
        );

        result = result.replace(
          /(?<!\\)\$(?!\s)([^\n$]+?)(?<!\s)(?<!\\)\$(?!\d)/g,
          (match, tex) => renderMath(tex, false) ?? match
        );

        return result;
      };

      const chunks = markdown.split(
        /(```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]*`)/g
      );
      const prepared = chunks
        .map((chunk, index) => {
          if (index % 2 === 1) return chunk;
          return transformChunk(transformMath(chunk));
        })
        .join("");

      return { prepared, mathHtml };
    };

    const loadNote = async () => {
      const file = new URLSearchParams(window.location.search).get("file");

      if (!file) {
        showMessage("未指定要查看的笔记，请从学习笔记列表进入。", true);
        return;
      }

      if (typeof window.marked === "undefined") {
        showMessage("笔记渲染脚本加载失败，请刷新重试。");
        return;
      }

      contentRoot.replaceChildren(createStatus("正在加载笔记…"));

      try {
        const index = await fetchIndex();
        let found = null;

        (index.categories || []).forEach((category) => {
          (category.notes || []).forEach((note) => {
            if (note.file === file) {
              found = { category, note };
            }
          });
        });

        if (!found) {
          showMessage("没有找到这篇笔记，可能链接已失效。", true);
          return;
        }

        const response = await fetch(encodeURI(found.note.file), {
          cache: "no-cache",
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const markdown = await response.text();
        const { prepared, mathHtml } = preprocessMarkdown(markdown);
        let html = window.marked.parse(prepared, {
          gfm: true,
          breaks: true,
        });

        if (mathHtml.length > 0) {
          html = html.replace(
            /KATEXPLACEHOLDER(\d+)X/g,
            (match, index) => mathHtml[Number(index)] ?? match
          );
        }

        categoryElement.textContent = found.category.name;
        titleElement.textContent = found.note.title;
        header.hidden = false;
        document.title = `${found.note.title} - 学习笔记`;
        contentRoot.innerHTML = html;
      } catch (error) {
        showMessage("加载笔记内容失败，请稍后再试。");
      }
    };

    loadNote();
  }
})();

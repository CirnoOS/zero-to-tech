import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  appType: "mpa",
  build: {
    rolldownOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        notes: resolve(import.meta.dirname, "notes/index.html"),
        note: resolve(import.meta.dirname, "notes/note.html"),
        works: resolve(import.meta.dirname, "works/index.html"),
        poemPuzzle: resolve(
          import.meta.dirname,
          "works/poem-puzzle/index.html"
        ),
      },
    },
  },
});

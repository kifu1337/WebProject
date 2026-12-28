import {copyFileSync} from "node:fs";
import {join} from "node:path";
import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";

// Собираем один файл app.js (IIFE) + app.js.map для подключения обычным <script>.
// `npm run build`     — режим development: без минификации, с sourcemap (сборка для разработчика)
// `npm run build:min` — минифицированная сборка, sourcemap тоже кладётся рядом
export default defineConfig(function ({mode}) {
    const isDev = mode === "development";
    return {
        plugins: [react(), {
            name: "publish-pages-bundle",
            writeBundle(options) {
                for (const file of ["app.js", "app.js.map"]) {
                    copyFileSync(join(options.dir, file), join(process.cwd(), file));
                }
            }
        }],
        publicDir: false,
        define: {
            "process.env.NODE_ENV": JSON.stringify(isDev ? "development" : "production")
        },
        build: {
            outDir: "dist",
            emptyOutDir: false, // сохраняем файлы сайта
            sourcemap: true,
            minify: isDev ? false : "esbuild",
            target: "es2018",
            lib: {
                entry: "main.jsx",
                name: "DrupalCoderApp",
                formats: ["iife"],
                fileName: function () {
                    return "app.js";
                }
            }
        }
    };
});

import { createServer } from "vite";
import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

// Pre-render meaningful HTML for crawlers, sharing tools and slow connections.
// React hydrates the same interactive page when JavaScript loads.
const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  const markup = renderToString(createElement(App));
  const html = await readFile("dist/index.html", "utf8");
  await writeFile(
    "dist/index.html",
    html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`),
  );
  console.log("Pre-rendered HN website: complete public content in HTML.");
} finally {
  await server.close();
}

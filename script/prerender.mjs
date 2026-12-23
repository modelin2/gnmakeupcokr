// 빌드 마지막 단계: index.html(첫 화면)에 본문을 넣고, 나머지 주소용 빈 틀은 app.html로 남긴다.
import fs from "node:fs";
import { render } from "../dist/ssr/entry-server.js";

const dir = new URL("../dist/public/", import.meta.url);
const shell = fs.readFileSync(new URL("index.html", dir), "utf8");
const root = '<div id="root"></div>';
if (!shell.includes(root)) throw new Error("index.html에 root가 없습니다");
const body = render();
if (body.length < 5000) throw new Error("첫 화면 본문이 비어 있습니다: " + body.length);
fs.writeFileSync(new URL("app.html", dir), shell);
fs.writeFileSync(new URL("index.html", dir), shell.replace(root, () => `<div id="root">${body}</div>`));
console.log("prerender", body.length);
process.exit(0);

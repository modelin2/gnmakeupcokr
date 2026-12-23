import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";

// 빌드 때 첫 화면을 HTML로 미리 만들어 둔다(script/prerender.mjs). 검색·AI가 본문을 바로 읽게 하기 위함.
export const render = () => renderToString(<Router ssrPath="/"><App /></Router>);

import fs from "fs";
import nunjucks from "nunjucks";

import { renderMessage } from "./renderers/message.js";
import { renderPyramid } from "./renderers/pyramid.js";

const RENDERERS = {
  MESSAGE: renderMessage,
  PYRAMID: renderPyramid
};

function normalizeSlide(s) {
  // Map your current keys to the engine's expected keys
  const layout = s.layout ?? s.diagram_type ?? "MESSAGE";
  const fallback = s.fallback ?? s.fallback_layout;

  return {
    ...s,
    layout,
    fallback,
    so_what: s.so_what ?? s.judgment ?? "",
    // Keep content as-is
    content: s.content ?? {}
  };
}

const deck = JSON.parse(fs.readFileSync("deck/deck.json", "utf8"));
nunjucks.configure({ autoescape: true });

const slides = (deck.slides || []).map(normalizeSlide);

const slidesHtml = slides.map((slide) => {
  const renderer = RENDERERS[slide.layout] || RENDERERS.MESSAGE;
  return renderer(slide);
}).join("\n");

const html = nunjucks.render("template/base.html", { slides: slidesHtml });
fs.writeFileSync("dist/index.html", html);

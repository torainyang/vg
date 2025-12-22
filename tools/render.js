
// tools/render.js
import fs from "fs";
import path from "path";
import nunjucks from "nunjucks";

import { renderMessage } from "./renderers/message.js";
import { renderPyramid } from "./renderers/pyramid.js";
import { renderDriverTree } from "./renderers/driverTree.js";
import { renderFlow } from "./renderers/flow.js";
import { renderMatrix2x2 } from "./renderers/matrix2x2.js";
import { renderGrid } from "./renderers/grid.js";
import { renderRoadmap } from "./renderers/roadmap.js";
import { renderMaturity } from "./renderers/maturity.js";
import { renderBeforeAfter } from "./renderers/beforeAfter.js";
import { renderOptions } from "./renderers/options.js";
import { renderHeatmap } from "./renderers/heatmap.js";
import { renderScorecard } from "./renderers/scorecard.js";

const RENDERERS = {
  MESSAGE: renderMessage,
  PYRAMID: renderPyramid,
  DRIVER_TREE: renderDriverTree,
  FLOW: renderFlow,
  MATRIX_2X2: renderMatrix2x2,
  GRID: renderGrid,
  ROADMAP: renderRoadmap,
  MATURITY: renderMaturity,
  BEFORE_AFTER: renderBeforeAfter,
  OPTIONS: renderOptions,
  HEATMAP: renderHeatmap,
  SCORECARD: renderScorecard
};

const deckPath = path.resolve("deck/deck.json");
const outPath = path.resolve("dist/index.html");
const baseTpl = path.resolve("template/base.html");

const deck = JSON.parse(fs.readFileSync(deckPath, "utf-8"));

nunjucks.configure({ autoescape: true });

const slidesHtml = deck.slides.map(slide => {
  const renderer = RENDERERS[slide.layout];
  if (!renderer) {
    throw new Error(`No renderer for layout: ${slide.layout}`);
  }
  return renderer(slide);
}).join("\n");

const html = nunjucks.render(baseTpl, {
  meta: deck.meta,
  slides: slidesHtml
});

fs.writeFileSync(outPath, html);
console.log("Deck rendered:", outPath);

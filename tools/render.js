import fs from "fs";
import nunjucks from "nunjucks";

const deck = JSON.parse(fs.readFileSync("deck/deck.json","utf8"));
nunjucks.configure({autoescape:true});

const slides = (deck.slides || []).map(s=>`
<section class="slide">
  <h1>${s.title}</h1>
<p>${s.so_what ?? s.judgment ?? ""}</p>
</section>
`).join("");

const html = nunjucks.render("template/base.html",{slides});
fs.writeFileSync("dist/index.html",html);

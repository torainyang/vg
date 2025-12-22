export function renderMessage(slide) {
  const title = slide.title ?? "";
  const soWhat = slide.so_what ?? "";
  const headline = slide.content?.headline ?? "";
  const points = slide.content?.key_points ?? [];

  return `
  <section class="slide message">
    <header class="slide-header">
      <h1>${title}</h1>
      <p class="so-what">${soWhat}</p>
    </header>
    <div class="content">
      <div class="card">
        <h3>Headline</h3>
        <div style="font:700 16px Arial; margin:6px 0 10px;">${headline}</div>
        <h3>Key points</h3>
        <ul>${points.map(p => `<li>${p}</li>`).join("")}</ul>
      </div>
    </div>
    <footer class="implication"></footer>
  </section>`;
}

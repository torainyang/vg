export function renderPyramid(slide) {
  const title = slide.title ?? "";
  const soWhat = slide.so_what ?? "";
  const headline = slide.content?.headline ?? "";
  const points = slide.content?.key_points ?? [];

  // Simple 3-layer pyramid effect using cards
  const layers = [
    points[0] ?? "",
    points[1] ?? "",
    points[2] ?? ""
  ].filter(Boolean);

  return `
  <section class="slide pyramid">
    <header class="slide-header">
      <h1>${title}</h1>
      <p class="so-what">${soWhat}</p>
    </header>
    <div class="content">
      <div class="card" style="margin-bottom:12px;">
        <h3>Top message</h3>
        <div style="font:700 16px Arial; color:var(--blue);">${headline}</div>
      </div>

      <div style="display:grid; gap:10px;">
        ${layers.map((t, i) => `
          <div class="card" style="margin-left:${i * 24}px;">
            <div style="font:700 14px Arial;">${t}</div>
          </div>
        `).join("")}
      </div>
    </div>
    <footer class="implication"></footer>
  </section>`;
}

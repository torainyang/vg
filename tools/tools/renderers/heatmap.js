export function renderHeatmap(slide) {
  const { title, so_what, implication, content } = slide;
  const { rows, cols, values, legend = {}, top_actions = [] } = content;

  const header = `
    <header class="slide-header">
      <h1>${title}</h1>
      <p class="so-what">${so_what}</p>
    </header>
  `;

  const tableHead = `
    <thead>
      <tr>
        <th></th>
        ${cols.map(c => `<th>${c}</th>`).join("")}
      </tr>
    </thead>
  `;

  const tableBody = `
    <tbody>
      ${rows.map((r, i) => `
        <tr>
          <th>${r}</th>
          ${cols.map((_, j) => {
            const v = values?.[i]?.[j] ?? 0;
            return `<td class="heat h-${v}">${v}</td>`;
          }).join("")}
        </tr>
      `).join("")}
    </tbody>
  `;

  const actions = top_actions.length
    ? `<aside class="actions">
         <h3>Top actions</h3>
         <ul>${top_actions.map(a => `<li>${a}</li>`).join("")}</ul>
       </aside>`
    : "";

  const legendHtml = Object.keys(legend).length
    ? `<aside class="legend">
         ${Object.entries(legend).map(([k, v]) => `<div><span class="swatch h-${k}"></span>${v}</div>`).join("")}
       </aside>`
    : "";

  const footer = `<footer class="implication">${implication}</footer>`;

  return `
  <section class="slide heatmap">
    ${header}
    <div class="content grid-heatmap">
      <table class="heatmap-table">
        ${tableHead}
        ${tableBody}
      </table>
      <div class="side">
        ${legendHtml}
        ${actions}
      </div>
    </div>
    ${footer}
  </section>`;
}

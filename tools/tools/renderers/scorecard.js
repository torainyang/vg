export function renderScorecard(slide) {
  const { title, so_what, implication, content } = slide;
  const { north_star, metrics, leading_indicators = [], lagging_indicators = [], review_cadence } = content;

  const header = `
    <header class="slide-header">
      <h1>${title}</h1>
      <p class="so-what">${so_what}</p>
    </header>
  `;

  const northStar = `
    <section class="north-star">
      <h3>North Star</h3>
      <div class="ns-name">${north_star.name}</div>
      <div class="ns-def">${north_star.definition}</div>
    </section>
  `;

  const table = `
    <table class="metrics">
      <thead>
        <tr>
          <th>Metric</th><th>Formula</th><th>Target</th><th>Owner</th>
        </tr>
      </thead>
      <tbody>
        ${metrics.map(m => `
          <tr>
            <td>${m.name}</td>
            <td>${m.formula ?? ""}</td>
            <td>${m.target ?? ""}</td>
            <td>${m.owner ?? ""}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;

  const indicators = `
    <div class="indicators">
      ${leading_indicators.length ? `<div><strong>Leading</strong><ul>${leading_indicators.map(i => `<li>${i}</li>`).join("")}</ul></div>` : ""}
      ${lagging_indicators.length ? `<div><strong>Lagging</strong><ul>${lagging_indicators.map(i => `<li>${i}</li>`).join("")}</ul></div>` : ""}
    </div>
  `;

  const cadence = review_cadence ? `<div class="cadence">Review cadence: <strong>${review_cadence}</strong></div>` : "";
  const footer = `<footer class="implication">${implication}</footer>`;

  return `
  <section class="slide scorecard">
    ${header}
    <div class="content">
      ${northStar}
      ${table}
      ${indicators}
      ${cadence}
    </div>
    ${footer}
  </section>`;
}

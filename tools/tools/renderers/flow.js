export function renderFlow(slide) {
  const { title, so_what, implication, content } = slide;
  const { steps, loop_back_to, inputs = [], outputs = [] } = content;

  const header = `
    <header class="slide-header">
      <h1>${title}</h1>
      <p class="so-what">${so_what}</p>
    </header>
  `;

  const stepsHtml = `
    <ol class="flow-steps">
      ${steps.map((s, i) => `
        <li>
          <span class="idx">${i + 1}</span>
          <div class="box">
            <div class="label">${s.label}</div>
            ${s.desc ? `<div class="desc">${s.desc}</div>` : ""}
          </div>
        </li>
      `).join("")}
    </ol>
  `;

  const io = `
    <div class="io">
      ${inputs.length ? `<div class="inputs"><strong>Inputs</strong><ul>${inputs.map(i => `<li>${i}</li>`).join("")}</ul></div>` : ""}
      ${outputs.length ? `<div class="outputs"><strong>Outputs</strong><ul>${outputs.map(o => `<li>${o}</li>`).join("")}</ul></div>` : ""}
    </div>
  `;

  const loop = loop_back_to
    ? `<div class="loop">Loop back to: <strong>${loop_back_to}</strong></div>`
    : "";

  const footer = `<footer class="implication">${implication}</footer>`;

  return `
  <section class="slide flow">
    ${header}
    <div class="content">
      ${stepsHtml}
      ${loop}
      ${io}
    </div>
    ${footer}
  </section>`;
}

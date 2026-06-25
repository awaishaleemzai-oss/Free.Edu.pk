/* ============================================================
   js/cards.js
   Turns resource objects into the card markup used on the
   homepage, stage pages, and the all-resources directory.
   ============================================================ */

const SabSeekheinCards = {
  renderResourceGrid(resources) {
    if (!resources || resources.length === 0) {
      return `
        <div class="empty-state">
          <span class="empty-mark" aria-hidden="true">&mdash;</span>
          <p>Nothing matches that search yet. Try a different word, or <a href="contribute.html">suggest a resource</a> if you know one that should be here.</p>
        </div>
      `;
    }

    return `
      <div class="resource-grid">
        ${resources.map(r => this.renderCard(r)).join("")}
      </div>
    `;
  },

  renderCard(r) {
    const name = SabSeekhein.escapeHtml(r.name);
    const type = SabSeekhein.escapeHtml(r.type);
    const cost = SabSeekhein.escapeHtml(r.cost || "Free");
    const desc = SabSeekhein.escapeHtml(r.desc);
    const link = SabSeekhein.escapeHtml(r.link);
    const tags = (r.tags || []).map(t => `<span class="tag">${SabSeekhein.escapeHtml(t)}</span>`).join("");

    return `
      <a class="resource-card" href="${link}" target="_blank" rel="noopener">
        <div class="resource-card-top">
          <span class="cost-pill">${cost}</span>
          <span class="resource-type">${type}</span>
        </div>
        <h3>${name}</h3>
        <p>${desc}</p>
        <div class="tag-row">${tags}</div>
        <span class="resource-card-go" aria-hidden="true">Visit &rarr;</span>
      </a>
    `;
  }
};

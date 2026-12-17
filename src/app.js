(() => {
  const search = document.querySelector("#project-search");
  const sort = document.querySelector("#sort");
  const grid = document.querySelector("#project-grid");
  const cards = [...grid.querySelectorAll("[data-project]")];
  const buttons = [...document.querySelectorAll("[data-filter]")];
  const results = document.querySelector("#result-count");
  const empty = document.querySelector(".empty-state");
  const filters = new Set(buttons.map((button) => button.dataset.filter));
  const state = { category: "all", query: "", sort: "featured" };
  const robots = document.querySelector('meta[name="robots"]');
  const defaultRobots = robots.content;

  function syncFromURL() {
    const params = new URLSearchParams(location.search);
    state.query = params.get("q") || "";
    state.category = filters.has(params.get("category"))
      ? params.get("category")
      : "all";
    state.sort = ["az", "za"].includes(params.get("sort"))
      ? params.get("sort")
      : "featured";
    search.value = state.query;
    sort.value = state.sort;
  }

  function update(writeURL = true) {
    const tokens = state.query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    let count = 0;
    cards.forEach((card) => {
      const matchesCategory =
        state.category === "all" || card.dataset.category === state.category;
      const matchesQuery = tokens.every((token) =>
        card.dataset.search.includes(token),
      );
      card.hidden = !(matchesCategory && matchesQuery);
      if (!card.hidden) count++;
    });
    [...cards]
      .sort((a, b) => {
        if (state.sort === "featured")
          return Number(a.dataset.index) - Number(b.dataset.index);
        const comparison = a.dataset.name.localeCompare(b.dataset.name);
        return state.sort === "za" ? -comparison : comparison;
      })
      .forEach((card) => grid.append(card));

    buttons.forEach((button) => {
      const active = button.dataset.filter === state.category;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    results.textContent = `${count} ${count === 1 ? "project" : "projects"}${count < cards.length ? ` of ${cards.length}` : ""}`;
    empty.hidden = count !== 0;
    grid.hidden = count === 0;
    if (writeURL) {
      const url = new URL(location.href);
      state.query.trim()
        ? url.searchParams.set("q", state.query.trim())
        : url.searchParams.delete("q");
      state.category !== "all"
        ? url.searchParams.set("category", state.category)
        : url.searchParams.delete("category");
      state.sort !== "featured"
        ? url.searchParams.set("sort", state.sort)
        : url.searchParams.delete("sort");
      history.replaceState(null, "", url);
    }
    // Public search/filter URLs are useful to share, but are not landing pages.
    const params = new URLSearchParams(location.search);
    robots.content = ["q", "category", "sort"].some((key) => params.has(key))
      ? `noindex, follow, ${defaultRobots}`
      : defaultRobots;
  }

  document
    .querySelector(".search-form")
    .addEventListener("submit", (event) => event.preventDefault());
  search.addEventListener("input", () => {
    state.query = search.value;
    update();
  });
  sort.addEventListener("change", () => {
    state.sort = sort.value;
    update();
  });
  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      state.category = button.dataset.filter;
      update();
    }),
  );
  document.querySelector(".reset-button").addEventListener("click", () => {
    state.query = "";
    state.category = "all";
    state.sort = "featured";
    search.value = "";
    sort.value = "featured";
    update();
    search.focus();
  });
  document.querySelector(".surprise-button").addEventListener("click", () => {
    const available = cards.filter((card) => !card.hidden);
    const pool = available.length ? available : cards;
    const values = new Uint32Array(1);
    crypto.getRandomValues(values);
    pool[values[0] % pool.length].querySelector(".project-link").click();
  });
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    if (
      event.key === "/" &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.altKey &&
      !target.closest('input, textarea, select, [contenteditable="true"]')
    ) {
      event.preventDefault();
      search.focus();
    }
    if (
      event.key === "Escape" &&
      document.activeElement === search &&
      search.value
    ) {
      search.value = "";
      state.query = "";
      update();
    }
  });
  window.addEventListener("popstate", () => {
    syncFromURL();
    update(false);
  });
  syncFromURL();
  update(false);
  document.querySelector(".directory-controls").hidden = false;
  document.querySelector(".filter-row").hidden = false;
  document.querySelector(".surprise-button").hidden = false;
})();

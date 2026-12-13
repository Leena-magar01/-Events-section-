(function () {
  "use strict";

  const gridEl = document.getElementById("events-grid");
  const emptyEl = document.getElementById("events-empty");
  const categorySelect = document.getElementById("category-select");
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const resetBtn = document.getElementById("reset-filters-btn");

  const state = {
    status: "all",
    category: "all"
  };

  /**
   * Escapes HTML special characters to prevent XSS when rendering event data.
   */
  function escapeHtml(value) {
    const str = String(value ?? "");
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Builds a single, consistent Event Card DOM element from an event data object.
   */
  function createEventCard(event) {
    const isCompleted = event.status === "Completed";
    const card = document.createElement("article");
    card.className = `event-card${isCompleted ? " is-completed" : ""}`;
    card.setAttribute("role", "listitem");

    const statusBadgeClass = isCompleted
      ? "badge-status-completed"
      : "badge-status-upcoming";
    const statusLabel = isCompleted ? "Cleared" : "Upcoming";

    const ctaClass = isCompleted ? "mario-btn-completed" : "mario-btn-primary";
    const ctaLabel = isCompleted ? "View Recap" : "Register Now";

    card.innerHTML = `
      <div class="event-poster">
        <img
          class="event-poster-img"
          src="${escapeHtml(event.poster)}"
          alt="${escapeHtml(event.title)} poster"
          loading="lazy"
        />
        <div class="event-badges">
          <span class="badge badge-category">${escapeHtml(event.category)}</span>
          <span class="badge ${statusBadgeClass}">${statusLabel}</span>
        </div>
      </div>

      <div class="event-body">
        <h3 class="event-title" title="${escapeHtml(event.title)}">
          ${escapeHtml(event.title)}
        </h3>

        <div class="event-meta">
          <div class="meta-row" title="${escapeHtml(event.dateTime)}">
            <svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span class="meta-text">${escapeHtml(event.dateTime)}</span>
          </div>

          <div class="meta-row" title="${escapeHtml(event.venue)}">
            <svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span class="meta-text">${escapeHtml(event.venue)}</span>
          </div>
        </div>

        <p class="event-description">${escapeHtml(event.description)}</p>

        <div class="event-footer">
          <a
            class="mario-btn ${ctaClass}"
            href="${escapeHtml(event.registrationUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${ctaLabel}
          </a>
        </div>
      </div>
    `;

    return card;
  }

  /**
   * Populates the category dropdown dynamically from EVENTS_DATA.
   */
  function populateCategories() {
    const categories = Array.from(
      new Set(EVENTS_DATA.map((item) => item.category).filter(Boolean))
    ).sort();

    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categorySelect.appendChild(option);
    });
  }

  /**
   * Filters and renders the event cards into the grid.
   */
  function renderEvents() {
    const filtered = EVENTS_DATA.filter((event) => {
      const matchesStatus =
        state.status === "all" || event.status === state.status;
      const matchesCategory =
        state.category === "all" || event.category === state.category;
      return matchesStatus && matchesCategory;
    });

    gridEl.innerHTML = "";

    if (filtered.length === 0) {
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    const fragment = document.createDocumentFragment();
    filtered.forEach((event) => {
      fragment.appendChild(createEventCard(event));
    });
    gridEl.appendChild(fragment);
  }

  function setActiveTab(status) {
    state.status = status;
    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.status === status;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    renderEvents();
  }

  function bindEvents() {
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setActiveTab(btn.dataset.status);
      });
    });

    categorySelect.addEventListener("change", (e) => {
      state.category = e.target.value;
      renderEvents();
    });

    resetBtn.addEventListener("click", () => {
      state.category = "all";
      categorySelect.value = "all";
      setActiveTab("all");
    });
  }

  // Initialize
  if (typeof EVENTS_DATA !== "undefined" && Array.isArray(EVENTS_DATA)) {
    populateCategories();
    bindEvents();
    renderEvents();
  }
})();

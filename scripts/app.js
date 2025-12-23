/* =========================
   MOCK DATA (UI TESTING)
========================= */

const shows = [
    { id: "show1", title: "Example Show", image: "assets/placeholder.png", episodes: 8 },
    { id: "show2", title: "Another Show", image: "assets/placeholder.png", episodes: 5 },
    { id: "show3", title: "Late Night Comfort", image: "assets/placeholder.png", episodes: 22 },
    { id: "show4", title: "Background TV", image: "assets/placeholder.png", episodes: 40 },
    { id: "show5", title: "Mini Series", image: "assets/placeholder.png", episodes: 6 },
    { id: "show6", title: "Long Running Sitcom", image: "assets/placeholder.png", episodes: 120 },
    { id: "show7", title: "Animated Shorts", image: "assets/placeholder.png", episodes: 52 },
    { id: "show8", title: "Documentary Series", image: "assets/placeholder.png", episodes: 10 },
    { id: "show9", title: "Seasonal Watch", image: "assets/placeholder.png", episodes: 24 },
    { id: "show10", title: "Classic Episodes", image: "assets/placeholder.png", episodes: 95 },
    { id: "show11", title: "One-Off Specials", image: "assets/placeholder.png", episodes: 12 },
    { id: "show12", title: "Comfort Rewatch", image: "assets/placeholder.png", episodes: 60 }
  ];
  
  /* =========================
     DOM REFERENCES
  ========================= */
  
  const home = document.getElementById("home");
  const detail = document.getElementById("detail");
  const episodeList = document.getElementById("episodeList");
  const backBtn = document.getElementById("backBtn");
  const sideMenu = document.getElementById("sideMenu");
  const themeLink = document.getElementById("themeStylesheet");
  const themesView = document.getElementById("themes");
  
  let lastFocusedTileIndex = 0;
  let currentView = "grid";
  
  /* =========================
     THEME SYSTEM
  ========================= */
  
  const themes = {
    dark: "styles/themes/theme-dark.css",
    light: "styles/themes/theme-light.css",
    oled: "styles/themes/theme-oled.css",
    accent: "styles/themes/theme-accent.css",
    pink: "styles/themes/theme-pink.css"
  };

  const themeMeta = [
    { key: "dark", label: "Dark" },
    { key: "light", label: "Light" },
    { key: "oled", label: "OLED" },
    { key: "accent", label: "Accent" },
    { key: "pink", label: "Pink" }
  ];
  
  
  const themeKeys = Object.keys(themes);
  let currentThemeIndex = 0;
  
  function applyTheme(themeName) {
    themeLink.href = themes[themeName];
    localStorage.setItem("selectedTheme", themeName);
  }
  
  function cycleTheme() {
    currentThemeIndex = (currentThemeIndex + 1) % themeKeys.length;
    applyTheme(themeKeys[currentThemeIndex]);
  }
  
  // Restore saved theme
  const savedTheme = localStorage.getItem("selectedTheme");
  if (savedTheme && themes[savedTheme]) {
    applyTheme(savedTheme);
    currentThemeIndex = themeKeys.indexOf(savedTheme);
  }
  
  /* =========================
     HOME / SELECTION VIEW
  ========================= */
  
  function renderHome() {
    home.innerHTML = "";
    showView(home);
  
    if (currentView === "grid") {
      home.classList.add("grid");
      home.classList.remove("list");
  
      shows.forEach((show, index) => {
        const tile = document.createElement("button");
        tile.className = "tile";
        tile.innerHTML = `
          <img src="${show.image}">
          <div class="caption">${show.title}</div>
        `;
  
        tile.onclick = () => {
          lastFocusedTileIndex = index;
          openShow(show);
        };
  
        home.appendChild(tile);
      });
  
      home.querySelectorAll(".tile")[lastFocusedTileIndex]?.focus();
    }
  
    if (currentView === "list") {
      home.classList.remove("grid");
      home.classList.add("list");
  
      shows.forEach((show, index) => {
        const item = document.createElement("button");
        item.className = "list-item";
        item.textContent = show.title;
  
        item.onclick = () => {
          lastFocusedTileIndex = index;
          openShow(show);
        };
  
        home.appendChild(item);
      });
  
      home.querySelectorAll(".list-item")[lastFocusedTileIndex]?.focus();
    }
  }
  
  
  
  /* =========================
     DETAIL / EPISODE VIEW
  ========================= */
  
  function openShow(show) {
    showView(detail);
  
    episodeList.innerHTML = "";
  
    for (let i = 1; i <= show.episodes; i++) {
      const ep = document.createElement("button");
      ep.className = "episode";
      ep.textContent = `Episode ${i}`;
      episodeList.appendChild(ep);
    }
  
    backBtn.focus();
  }
  
  
  /* =========================
     BACK NAVIGATION
  ========================= */
  
  function goBackToHome() {
    themesView.classList.add("hidden");
    renderHome();
  }
  
  backBtn.onclick = goBackToHome;
  
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !detail.classList.contains("hidden")) {
      goBackToHome();
    }
  });
  
  /* =========================
     SIDE MENU CONTROLS
  ========================= */
  
  sideMenu.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
  
    const view = btn.dataset.view;
    const action = btn.dataset.action;
  
    if (view) {
      currentView = view;
      renderHome();
    }
  
    if (action === "theme") {
      renderThemeSelection();
    }
  });
  
  function setView(view) {
    currentView = view;
  
    if (view === "list") {
      home.classList.remove("grid");
      home.classList.add("list");
    } else {
      home.classList.add("grid");
      home.classList.remove("list");
    }
  }

  function renderThemeSelection() {
    showView(themesView);
  
    themesView.innerHTML = "";
  
    themeMeta.forEach((theme) => {
      const tile = document.createElement("button");
      tile.className = "tile theme-tile";
      tile.innerHTML = `<div class="caption">${theme.label}</div>`;
  
      tile.onclick = () => {
        applyTheme(theme.key);
        renderHome();
      };
  
      themesView.appendChild(tile);
    });
  
    themesView.querySelector(".tile")?.focus();
  }
  
  
  function showView(view) {
    home.classList.add("hidden");
    detail.classList.add("hidden");
    themesView.classList.add("hidden");
  
    view.classList.remove("hidden");
  }
  
  
  /* =========================
     INITIAL LOAD
  ========================= */
  
  renderHome();
  
/* =========================
   MOCK DATA (UI TESTING)
========================= */

const shows = [
    { id: "show1", title: "Landman", image: "assets/landman.avif", episodes: 20 },
    { id: "show2", title: "Loki", image: "assets/loki-cover.jpg", episodes: 16 },
    { id: "show3", title: "Outer Banks", image: "assets/outerbanks-cover.jpg", episodes: 40 },
    { id: "show4", title: "Reacher", image: "assets/reacher-cover.jpg", episodes: 30 },
    { id: "show5", title: "Stranger Things", image: "assets/stranger-things.jpeg", episodes: 50 },
    { id: "show6", title: "Severance", image: "assets/severance.jpeg", episodes: 16 },
  ];
  
  const movies = [
    { id: "movie1", title: "Inception", image: "assets/inception-cover.jpg" },
    { id: "movie2", title: "The Batman", image: "assets/TheBatman-cover.jpg" },
    { id: "movie3", title: "Oppenheimer", image: "assets/oppenheimer-cover.jpg" },
    { id: "movie4", title: "Interstellar", image: "assets/interstellar-cover.jpg" },
    { id: "movie5", title: "Hunger Games", image: "assets/hungergames-cover.jpg" },
    { id: "movie6", title: "Avengers", image: "assets/avengers-cover.jpg" }
  ];
  
  /* =========================
     DOM REFERENCES
  ========================= */
  
  const home = document.getElementById("home");
  const showsGrid = document.getElementById("showsGrid");
  const moviesGrid = document.getElementById("moviesGrid");
  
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
    pink: "styles/themes/theme-pink.css",
    panthers: "styles/themes/theme-panthers.css",
    uga: "styles/themes/theme-uga.css",
    clemson: "styles/themes/theme-clemson.css"
  };
  
  const themeMeta = [
    { key: "dark", label: "Dark" },
    { key: "light", label: "Light" },
    { key: "oled", label: "OLED" },
    { key: "accent", label: "Accent" },
    { key: "pink", label: "Pink" },
    { key: "panthers", label: "Panthers" },
    { key: "uga", label: "Georgia" },
    { key: "clemson", label: "Clemson" }
  ];
  
  function applyTheme(themeName) {
    themeLink.href = themes[themeName];
    localStorage.setItem("selectedTheme", themeName);
  }
  
  const savedTheme = localStorage.getItem("selectedTheme");
  if (savedTheme && themes[savedTheme]) {
    applyTheme(savedTheme);
  }
  
  /* =========================
     HOME / SELECTION VIEW
  ========================= */
  
  function renderHome() {
    showView(home);
  
    showsGrid.innerHTML = "";
    moviesGrid.innerHTML = "";
  
    if (currentView === "grid") {
      shows.forEach((show, index) => {
        const tile = createTile(show, () => {
          lastFocusedTileIndex = index;
          openShow(show);
        });
        showsGrid.appendChild(tile);
      });
  
      movies.forEach((movie) => {
        const tile = createTile(movie, () => {
          console.log("PLAY MOVIE", movie.id);
        });
        moviesGrid.appendChild(tile);
      });
  
      showsGrid.querySelector(".tile")?.focus();
    }
  
    if (currentView === "list") {
      showsGrid.classList.remove("grid");
      moviesGrid.classList.remove("grid");
  
      shows.forEach((show, index) => {
        const item = document.createElement("button");
        item.className = "list-item";
        item.textContent = show.title;
        item.onclick = () => {
          lastFocusedTileIndex = index;
          openShow(show);
        };
        showsGrid.appendChild(item);
      });
  
      movies.forEach((movie) => {
        const item = document.createElement("button");
        item.className = "list-item";
        item.textContent = movie.title;
        item.onclick = () => {
          console.log("PLAY MOVIE", movie.id);
        };
        moviesGrid.appendChild(item);
      });
  
      showsGrid.querySelector(".list-item")?.focus();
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
  
    if (btn.dataset.view) {
      currentView = btn.dataset.view;
      renderHome();
    }
  
    if (btn.dataset.action === "theme") {
      renderThemeSelection();
    }
  });
  
  /* =========================
     THEME SELECTION VIEW
  ========================= */
  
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
  
  /* =========================
     VIEW SWITCHING
  ========================= */
  
  function showView(view) {
    home.classList.add("hidden");
    detail.classList.add("hidden");
    themesView.classList.add("hidden");
    view.classList.remove("hidden");
  }
  
  /* =========================
     TILE FACTORY
  ========================= */
  
  function createTile(item, onSelect) {
    const tile = document.createElement("button");
    tile.className = "tile";
    tile.innerHTML = `
      <img src="${item.image}">
      <div class="caption">${item.title}</div>
    `;
    tile.onclick = onSelect;
    return tile;
  }
  
  /* =========================
     INITIAL LOAD
  ========================= */
  
  renderHome();
  
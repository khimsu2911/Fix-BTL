const storageKey = "nutricheck_v3_data";
const themeKey = "nutricheck_v3_theme";
const profileKey = "nutricheck_v3_profile";
const targetDefault = 2200;

const defaultFoods = [
  {
    name: "Grilled chicken breast",
    category: "Protein",
    meal: "Lunch",
    calories: 165,
    protein: 31,
    carb: 0,
    fat: 3.6,
    fiber: 0,
    sugar: 0,
    sodium: 74,
    image: "download.jpg"
  },
  {
    name: "Greek yogurt bowl",
    category: "Breakfast",
    meal: "Breakfast",
    calories: 220,
    protein: 14,
    carb: 24,
    fat: 6,
    fiber: 2,
    sugar: 11,
    sodium: 90,
    image: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Brown rice",
    category: "Carb",
    meal: "Lunch",
    calories: 110,
    protein: 2.5,
    carb: 23,
    fat: 0.9,
    fiber: 1.8,
    sugar: 0.2,
    sodium: 5,
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Avocado toast",
    category: "Balanced",
    meal: "Snack",
    calories: 270,
    protein: 7,
    carb: 24,
    fat: 16,
    fiber: 6,
    sugar: 2,
    sodium: 200,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80"
  }
];

const els = {
  foodGrid: document.getElementById("foodGrid"),
  logList: document.getElementById("logList"),
  calorieValue: document.getElementById("calorieValue"),
  consumedText: document.getElementById("consumedText"),
  remainingText: document.getElementById("remainingText"),
  goalConsumed: document.getElementById("goalConsumed"),
  goalRemaining: document.getElementById("goalRemaining"),
  remainingTop: document.getElementById("remainingTop"),
  heroCalories: document.getElementById("heroCalories"),
  heroProtein: document.getElementById("heroProtein"),
  loggedCount: document.getElementById("loggedCount"),
  proteinText: document.getElementById("proteinText"),
  carbText: document.getElementById("carbText"),
  fatText: document.getElementById("fatText"),
  fiberText: document.getElementById("fiberText"),
  sugarText: document.getElementById("sugarText"),
  sodiumText: document.getElementById("sodiumText"),
  proteinBar: document.getElementById("proteinBar"),
  carbBar: document.getElementById("carbBar"),
  fatBar: document.getElementById("fatBar"),
  fiberBar: document.getElementById("fiberBar"),
  sugarBar: document.getElementById("sugarBar"),
  sodiumBar: document.getElementById("sodiumBar"),
  todayDate: document.getElementById("todayDate"),
  goalInput: document.getElementById("goalInput"),
  goalShown: document.getElementById("goalShown"),
  foodName: document.getElementById("foodName"),
  mealType: document.getElementById("mealType"),
  grams: document.getElementById("grams"),
  calories: document.getElementById("calories"),
  protein: document.getElementById("protein"),
  carb: document.getElementById("carb"),
  fat: document.getElementById("fat"),
  category: document.getElementById("category"),
  fiber: document.getElementById("fiber"),
  sugar: document.getElementById("sugar"),
  sodium: document.getElementById("sodium"),
  note: document.getElementById("note"),
  weightInput: document.getElementById("weightInput"),
  stepsInput: document.getElementById("stepsInput"),
  waterInput: document.getElementById("waterInput"),
  addMeal: document.getElementById("addMeal"),
  clearLog: document.getElementById("clearLog"),
  themeToggle: document.getElementById("themeToggle"),
  settingsToggle: document.getElementById("settingsToggle"),
  settingsModal: document.getElementById("settingsModal"),
  closeSettings: document.getElementById("closeSettings"),
  usernameInput: document.getElementById("usernameInput"),
  modalGoalInput: document.getElementById("modalGoalInput"),
  languageInput: document.getElementById("languageInput"),
  exportData: document.getElementById("exportData"),
  importData: document.getElementById("importData"),
  resetApp: document.getElementById("resetApp"),
  saveProfile: document.getElementById("saveProfile"),
  filterBreakfast: document.getElementById("filterBreakfast"),
  filterLunch: document.getElementById("filterLunch"),
  filterDinner: document.getElementById("filterDinner"),
  filterSnack: document.getElementById("filterSnack"),
  clearFilter: document.getElementById("clearFilter"),
  macroChart: document.getElementById("macroChart"),
  weeklyChart: document.getElementById("weeklyChart")
};

const fmt = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric"
});
els.todayDate.textContent = fmt.format(new Date());

let state = {
  log: JSON.parse(localStorage.getItem(storageKey)) || [],
  theme: localStorage.getItem(themeKey) || "light",
  profile: JSON.parse(localStorage.getItem(profileKey)) || {
    goal: targetDefault,
    username: "Guest",
    language: "English",
    weight: 0,
    steps: 0,
    water: 0
  },
  filter: "all"
};

function saveAll() {
  localStorage.setItem(storageKey, JSON.stringify(state.log));
  localStorage.setItem(themeKey, state.theme);
  localStorage.setItem(profileKey, JSON.stringify(state.profile));
}

function setTheme(next) {
  state.theme = next;
  document.body.classList.toggle("dark", next === "dark");
  els.themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
  saveAll();
}

function setProfileToUI() {
  els.goalInput.value = state.profile.goal || targetDefault;
  els.modalGoalInput.value = state.profile.goal || targetDefault;
  els.usernameInput.value = state.profile.username || "Guest";
  els.languageInput.value = state.profile.language || "English";
  els.weightInput.value = state.profile.weight || 0;
  els.stepsInput.value = state.profile.steps || 0;
  els.waterInput.value = state.profile.water || 0;
  els.goalShown.textContent = `${state.profile.goal || targetDefault} kcal`;
}

function totals() {
  return state.log.reduce((s, x) => {
    s.calories += x.calories;
    s.protein += x.protein;
    s.carb += x.carb;
    s.fat += x.fat;
    s.fiber += x.fiber;
    s.sugar += x.sugar;
    s.sodium += x.sodium;
    return s;
  }, { calories: 0, protein: 0, carb: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 });
}

function norm(v, max) {
  return Math.min(100, (v / max) * 100);
}

function foodItemCard(item) {
  return `<article class="food-card reveal">
    <img src="${item.image}" alt="${item.name}">
    <div class="food-card-body">
      <h3>${item.name}</h3>
      <p>${item.meal} · ${item.calories} kcal / 100g</p>
    </div>
  </article>`;
}

function renderFoods() {
  els.foodGrid.innerHTML = defaultFoods.map(foodItemCard).join("");
}

function makeWeeklyData() {
  const arr = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayKey = d.toISOString().slice(0, 10);
    const dayCalories = state.log.filter(x => x.date === dayKey).reduce((a, b) => a + b.calories, 0);
    arr.push({
      day: d.toLocaleDateString("en-US", { weekday: "short" }),
      calories: Math.round(dayCalories)
    });
  }
  return arr;
}

function drawMacroChart(t) {
  els.macroChart.innerHTML = `
    <svg viewBox="0 0 400 320" width="100%" height="320" role="img" aria-label="Macro chart">
      <rect width="400" height="320" rx="20" fill="transparent"></rect>
      <g transform="translate(200,150)">
        <circle r="92" fill="none" stroke="#e5eef9" stroke-width="28"></circle>
        <circle r="92" fill="none" stroke="#7c6cff" stroke-width="28" stroke-dasharray="${Math.max(0.01, t.protein * 2.8)} 1000" transform="rotate(-90)" stroke-linecap="round"></circle>
        <circle r="64" fill="none" stroke="#31c48d" stroke-width="22" stroke-dasharray="${Math.max(0.01, t.carb * 2.0)} 1000" transform="rotate(-90)" stroke-linecap="round"></circle>
        <circle r="38" fill="none" stroke="#f59e0b" stroke-width="18" stroke-dasharray="${Math.max(0.01, t.fat * 4.5)} 1000" transform="rotate(-90)" stroke-linecap="round"></circle>
        <text y="6" text-anchor="middle" fill="currentColor" font-size="20" font-weight="800">${Math.round(t.calories)} kcal</text>
        <text y="32" text-anchor="middle" fill="#667085" font-size="12">Today</text>
      </g>
      <g transform="translate(25,250)">
        <rect width="10" height="10" rx="3" fill="#7c6cff"></rect>
        <text x="16" y="9" font-size="12" fill="#667085">Protein</text>
        <rect x="96" width="10" height="10" rx="3" fill="#31c48d"></rect>
        <text x="112" y="9" font-size="12" fill="#667085">Carbs</text>
        <rect x="175" width="10" height="10" rx="3" fill="#f59e0b"></rect>
        <text x="191" y="9" font-size="12" fill="#667085">Fat</text>
      </g>
    </svg>`;
}

function drawWeeklyChart() {
  const data = makeWeeklyData();
  const max = Math.max(2200, ...data.map(d => d.calories)) + 200;
  const bars = data.map((d, i) => {
    const h = (d.calories / max) * 170;
    const x = 40 + i * 48;
    return `
      <rect x="${x}" y="${200 - h}" width="28" height="${h}" rx="10" fill="url(#g${i})"></rect>
      <text x="${x + 14}" y="220" text-anchor="middle" font-size="11" fill="#667085">${d.day}</text>
      <text x="${x + 14}" y="${190 - h}" text-anchor="middle" font-size="11" fill="currentColor">${d.calories}</text>`;
  }).join("");

  els.weeklyChart.innerHTML = `
    <svg viewBox="0 0 400 320" width="100%" height="320" role="img" aria-label="Weekly calorie chart">
      <defs>
        ${data.map((_, i) => `
          <linearGradient id="g${i}" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="#4f8cff"/>
            <stop offset="100%" stop-color="#64d2ff"/>
          </linearGradient>`).join("")}
      </defs>
      <line x1="30" y1="20" x2="30" y2="205" stroke="#cbd5e1"/>
      <line x1="30" y1="205" x2="370" y2="205" stroke="#cbd5e1"/>
      ${bars}
    </svg>`;
}

function update() {
  const t = totals();
  const goal = Number(state.profile.goal) || targetDefault;
  const rem = Math.max(0, goal - t.calories);

  document.documentElement.style.setProperty("--pct", `${Math.min(100, t.calories / goal * 100)}%`);

  els.calorieValue.textContent = Math.round(t.calories);
  els.consumedText.textContent = `${Math.round(t.calories)} kcal`;
  els.remainingText.textContent = `${Math.round(rem)} kcal`;
  els.goalConsumed.textContent = `${Math.round(t.calories)} kcal`;
  els.goalRemaining.textContent = `${Math.round(rem)} kcal`;
  els.remainingTop.textContent = `${Math.round(rem)} kcal`;
  els.heroCalories.textContent = Math.round(t.calories);
  els.heroProtein.textContent = `${t.protein.toFixed(0)}g`;
  els.loggedCount.textContent = `${state.log.length} meals`;

  els.proteinText.textContent = `${t.protein.toFixed(1)}g`;
  els.carbText.textContent = `${t.carb.toFixed(1)}g`;
  els.fatText.textContent = `${t.fat.toFixed(1)}g`;
  els.fiberText.textContent = `${t.fiber.toFixed(1)}g`;
  els.sugarText.textContent = `${t.sugar.toFixed(1)}g`;
  els.sodiumText.textContent = `${Math.round(t.sodium)}mg`;

  els.proteinBar.style.width = `${norm(t.protein, 180)}%`;
  els.carbBar.style.width = `${norm(t.carb, 250)}%`;
  els.fatBar.style.width = `${norm(t.fat, 80)}%`;
  els.fiberBar.style.width = `${norm(t.fiber, 35)}%`;
  els.sugarBar.style.width = `${norm(t.sugar, 80)}%`;
  els.sodiumBar.style.width = `${norm(t.sodium, 2300)}%`;

  els.goalShown.textContent = `${goal} kcal`;

  drawMacroChart(t);
  drawWeeklyChart();

  const visible = state.filter === "all" ? state.log : state.log.filter(x => x.meal === state.filter);
  els.logList.innerHTML = visible.length
    ? visible.map((item) => `
      <div class="log-item">
        <div>
          <strong>${item.name}</strong>
          <span>${item.meal} · ${item.category} · ${item.grams}g${item.note ? ` · ${item.note}` : ""}</span>
        </div>
        <div class="log-actions">
          <div style="text-align:right">
            <strong>${item.calories.toFixed(0)} kcal</strong>
            <span>P ${item.protein.toFixed(1)}g · C ${item.carb.toFixed(1)}g · F ${item.fat.toFixed(1)}g</span>
          </div>
          <button class="small-btn" data-remove="${item.id}">Delete</button>
          <button class="small-btn" data-edit="${item.id}">Edit</button>
        </div>
      </div>
    `).join("")
    : `<div class="log-item"><div><strong>No meals logged yet</strong><span>Add your first meal using the quick add form.</span></div></div>`;

  document.querySelectorAll("[data-remove]").forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.remove;
      state.log = state.log.filter(x => x.id !== id);
      saveAll();
      update();
    };
  });

  document.querySelectorAll("[data-edit]").forEach(btn => {
    btn.onclick = () => {
      const item = state.log.find(x => x.id === btn.dataset.edit);
      if (!item) return;
      els.foodName.value = item.name;
      els.mealType.value = item.meal;
      els.grams.value = item.grams;
      els.calories.value = (item.calories / item.grams) * 100;
      els.protein.value = (item.protein / item.grams) * 100;
      els.carb.value = (item.carb / item.grams) * 100;
      els.fat.value = (item.fat / item.grams) * 100;
      els.category.value = item.category;
      els.fiber.value = (item.fiber / item.grams) * 100;
      els.sugar.value = (item.sugar / item.grams) * 100;
      els.sodium.value = (item.sodium / item.grams) * 100;
      els.note.value = item.note || "";
      state.log = state.log.filter(x => x.id !== item.id);
      saveAll();
      update();
      window.location.hash = "#dashboard";
    };
  });
}

function addMeal() {
  const grams = Number(els.grams.value) || 100;
  const base = {
    name: els.foodName.value.trim() || "Custom food",
    meal: els.mealType.value,
    category: els.category.value.trim() || "General",
    grams,
    calories: (Number(els.calories.value) || 0) * grams / 100,
    protein: (Number(els.protein.value) || 0) * grams / 100,
    carb: (Number(els.carb.value) || 0) * grams / 100,
    fat: (Number(els.fat.value) || 0) * grams / 100,
    fiber: (Number(els.fiber.value) || 0) * grams / 100,
    sugar: (Number(els.sugar.value) || 0) * grams / 100,
    sodium: (Number(els.sodium.value) || 0) * grams / 100,
    note: els.note.value.trim(),
    date: new Date().toISOString().slice(0, 10),
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())
  };
  state.log.unshift(base);
  saveAll();
  update();
}

function loadProfile() {
  setProfileToUI();
  document.body.classList.toggle("dark", state.theme === "dark");
  els.themeToggle.textContent = state.theme === "dark" ? "☀️" : "🌙";
}

els.addMeal.onclick = addMeal;
els.clearLog.onclick = () => {
  state.log = [];
  saveAll();
  update();
};

els.themeToggle.onclick = () => setTheme(state.theme === "dark" ? "light" : "dark");
els.settingsToggle.onclick = () => els.settingsModal.classList.remove("hidden");
els.closeSettings.onclick = () => els.settingsModal.classList.add("hidden");

els.goalInput.oninput = () => {
  state.profile.goal = Number(els.goalInput.value) || targetDefault;
  els.modalGoalInput.value = state.profile.goal;
  saveAll();
  update();
};
els.modalGoalInput.oninput = () => {
  state.profile.goal = Number(els.modalGoalInput.value) || targetDefault;
  els.goalInput.value = state.profile.goal;
  saveAll();
  update();
};
els.usernameInput.oninput = () => {
  state.profile.username = els.usernameInput.value || "Guest";
  saveAll();
};
els.languageInput.oninput = () => {
  state.profile.language = els.languageInput.value || "English";
  saveAll();
};
els.saveProfile.onclick = () => {
  state.profile.weight = Number(els.weightInput.value) || 0;
  state.profile.steps = Number(els.stepsInput.value) || 0;
  state.profile.water = Number(els.waterInput.value) || 0;
  saveAll();
  update();
};

els.exportData.onclick = () => {
  const blob = new Blob([JSON.stringify({ log: state.log, profile: state.profile, theme: state.theme }, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "nutricheck-backup.json";
  a.click();
  URL.revokeObjectURL(a.href);
};

els.importData.onchange = e => {
  const file = e.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const data = JSON.parse(r.result);
      state.log = data.log || [];
      state.profile = { ...state.profile, ...(data.profile || {}) };
      state.theme = data.theme || state.theme;
      saveAll();
      loadProfile();
      update();
    } catch {
      alert("Invalid JSON");
    }
  };
  r.readAsText(file);
};

els.resetApp.onclick = () => {
  if (confirm("Reset app data?")) {
    localStorage.removeItem(storageKey);
    localStorage.removeItem(profileKey);
    localStorage.removeItem(themeKey);
    location.reload();
  }
};

["Breakfast", "Lunch", "Dinner", "Snack"].forEach(m => {
  document.getElementById("filter" + m).onclick = () => {
    state.filter = m;
    update();
  };
});
els.clearFilter.onclick = () => {
  state.filter = "all";
  update();
};

loadProfile();
renderFoods();
update();

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => e.isIntersecting && e.target.classList.add("reveal"));
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
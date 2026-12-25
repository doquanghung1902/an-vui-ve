// Bếp Xanh Theo Mùa — Logic gợi ý 3 món mỗi ngày theo mùa, lọc thực phẩm, modal 10 công thức & hiệu ứng mượt mà

const ALL_FOODS = [
  ...(window.FOODS_CORE || []),
  ...(window.FOODS_PRODUCE || []),
  ...(window.FOODS_WELLNESS || [])
];

// Phát hiện mùa Việt Nam từ tháng hiện tại (1-12)
function detectSeasonByMonth(month) {
  if ([2, 3, 4].includes(month)) return 'spring';
  if ([5, 6, 7].includes(month)) return 'summer';
  if ([8, 9, 10].includes(month)) return 'autumn';
  return 'winter'; // 11, 12, 1
}

const now = new Date();
const currentMonth = now.getMonth() + 1;
const autoSeason = detectSeasonByMonth(currentMonth);

// State ứng dụng
const state = {
  season: autoSeason,
  category: 'all',
  search: '',
  peakOnly: false,
  favoritesOnly: false,
  mode: 'standard',
  dailySeedOffset: 0,
  activeFoodId: null,
  favorites: JSON.parse(localStorage.getItem('chedoan_favs') || '[]'),
  cart: JSON.parse(localStorage.getItem('chedoan_cart') || '[]')
};

function savePrefs() {
  localStorage.setItem('chedoan_favs', JSON.stringify(state.favorites));
  localStorage.setItem('chedoan_cart', JSON.stringify(state.cart));
  updateBadges();
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
}

function updateBadges() {
  const favInline = document.getElementById('fav-count-inline');
  if (favInline) favInline.textContent = state.favorites.length;
  const cartBadge = document.getElementById('cart-count-badge');
  if (cartBadge) cartBadge.textContent = state.cart.length;
}

// Placeholder SVG khi ảnh đang tải hoặc lỗi
function getFallbackSvg(name) {
  const safe = encodeURIComponent(name.slice(0, 24));
  return `data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="%23ecfdf5"/><circle cx="400" cy="270" r="88" fill="%23a7f3d0"/><text x="400" y="285" font-family="sans-serif" font-size="48" font-weight="700" text-anchor="middle" fill="%23065f46">BX</text><text x="400" y="420" font-family="sans-serif" font-size="28" font-weight="600" text-anchor="middle" fill="%23064e3b">${safe}</text></svg>`;
}

// Seed ngẫu nhiên ổn định theo ngày (để mở lại cùng ngày vẫn gợi ý đúng 3 món)
function getDailyNumber() {
  const dayKey = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  return dayKey + state.dailySeedOffset;
}

function pickFromPool(pool, seed) {
  if (!pool.length) return null;
  const idx = Math.abs(seed * 2654435761) % pool.length;
  return pool[idx];
}

// Chọn 3 thực phẩm cân bằng mỗi ngày theo mùa đang chọn
function getDailyTrio() {
  const s = state.season;
  const seed = getDailyNumber();

  // Ưu tiên thực phẩm rộ đúng mùa đang chọn
  const prioritize = (arr) => {
    const peak = arr.filter(f => f.peakSeasons.includes(s));
    return peak.length ? peak : arr;
  };

  const proteinPool = prioritize(ALL_FOODS.filter(f => f.dailyGroup === 'protein'));
  const greenPool = prioritize(ALL_FOODS.filter(f => f.dailyGroup === 'greens'));
  const fruitPool = prioritize(ALL_FOODS.filter(f => f.dailyGroup === 'fruit'));

  const pick1 = pickFromPool(proteinPool, seed + 1);
  const pick2 = pickFromPool(greenPool.filter(f => f.id !== pick1?.id), seed + 7);
  const pick3 = pickFromPool(fruitPool.filter(f => f.id !== pick1?.id && f.id !== pick2?.id), seed + 19);

  return [pick1, pick2, pick3].filter(Boolean);
}

// Render header mùa & 4 nút chọn mùa
function renderSeasonPanel() {
  document.body.setAttribute('data-season', state.season);
  const datePill = document.getElementById('current-date-pill');
  const seasonObj = window.SEASONS[state.season];
  if (datePill) {
    const dateStr = now.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const autoName = window.SEASONS[autoSeason].name;
    datePill.textContent = `Hôm nay ${dateStr} · ${autoName} tại Việt Nam`;
  }

  document.getElementById('season-months-label').textContent = seasonObj.monthLabel;
  document.getElementById('season-summary').textContent = seasonObj.summary;
  document.getElementById('season-tip').innerHTML = `<strong>Mẹo theo mùa:</strong> ${seasonObj.climateTip}`;

  const switcher = document.getElementById('season-switcher');
  switcher.innerHTML = Object.values(window.SEASONS).map(s => {
    const active = s.id === state.season;
    const isAuto = s.id === autoSeason;
    return `
      <button type="button" onclick="setSeason('${s.id}')"
        class="px-3 py-2 rounded-xl text-xs font-semibold transition border text-left ${
          active
            ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
            : 'bg-white text-stone-700 border-emerald-200 hover:bg-emerald-100/70'
        }">
        <div>${s.name}</div>
        <div class="text-[10px] font-normal ${active ? 'text-emerald-100' : 'text-stone-400'}">${isAuto ? 'Hiện tại · ' : ''}${s.monthLabel}</div>
      </button>
    `;
  }).join('');
}

function setSeason(seasonId) {
  state.season = seasonId;
  state.dailySeedOffset = 0;
  renderSeasonPanel();
  renderDailyTrio();
  renderFoods();
}

// Render 3 thực phẩm gợi ý hôm nay
function renderDailyTrio() {
  const container = document.getElementById('daily-trio-grid');
  const trio = getDailyTrio();
  const roleLabels = [
    'Đạm / Cá béo / Dưỡng xương',
    'Rau xanh / Chất béo tốt / Trà',
    'Trái cây theo mùa ít đường'
  ];

  container.innerHTML = trio.map((food, idx) => {
    const inSeason = food.peakSeasons.includes(state.season);
    return `
      <article class="food-card card-pop bg-white rounded-3xl border border-emerald-200/80 overflow-hidden shadow-sm flex flex-col cursor-pointer" style="animation-delay:${idx * 75}ms" onclick="openFoodModal('${food.id}')">
        <div class="relative aspect-[4/3] bg-stone-100 overflow-hidden">
          <img src="${food.image}" alt="${food.name}" class="food-card-img w-full h-full object-cover" onerror="this.onerror=null;this.src='${getFallbackSvg(food.name)}'" />
          <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span class="px-2.5 py-1 rounded-full bg-emerald-700/95 text-white text-[11px] font-semibold shadow-sm">
              Gợi ý #${idx + 1} · ${roleLabels[idx]}
            </span>
          </div>
          ${inSeason ? `<span class="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-emerald-800 text-[11px] font-semibold shadow">Đúng rộ mùa</span>` : ''}
        </div>
        <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
          <div class="space-y-1.5">
            <h4 class="font-bold text-stone-900 text-base sm:text-lg leading-snug">${food.name}</h4>
            <p class="text-xs sm:text-sm text-stone-600 line-clamp-2">${food.subtitle}</p>
            <p class="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-xl px-2.5 py-1.5">
              <strong>Nổi bật:</strong> ${food.recipes[0].title} (+9 món khác)
            </p>
          </div>
          <div class="flex items-center justify-between gap-2 pt-1 border-t border-stone-100">
            <span class="text-xs font-semibold text-emerald-700">Xem 10 công thức →</span>
            <button type="button" onclick="event.stopPropagation(); toggleCartFood('${food.id}')" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-stone-200 text-stone-700 hover:bg-stone-100 transition">
              ${isInCart(food.id) ? '✓ Đã thêm' : '+ Đi chợ'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Render category filter pills
function renderCategoryFilters() {
  const el = document.getElementById('category-filters');
  el.innerHTML = window.CATEGORIES.map(c => {
    const active = c.id === state.category;
    return `
      <button type="button" onclick="setCategory('${c.id}')"
        class="shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
          active
            ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
            : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
        }">
        ${c.label}
      </button>
    `;
  }).join('');
}

function setCategory(catId) {
  state.category = catId;
  renderCategoryFilters();
  renderFoods();
}

function isInCart(foodId) {
  return state.cart.some(item => item.type === 'food' && item.id === foodId);
}

function isFavorite(foodId) {
  return state.favorites.includes(foodId);
}

function toggleFavorite(foodId, btnEl) {
  if (isFavorite(foodId)) {
    state.favorites = state.favorites.filter(id => id !== foodId);
    showToast('Đã bỏ khỏi mục yêu thích.');
  } else {
    state.favorites.push(foodId);
    showToast('Đã lưu vào mục yêu thích.');
  }
  savePrefs();
  if (btnEl) {
    btnEl.classList.remove('star-pop');
    void btnEl.offsetWidth;
    btnEl.classList.add('star-pop');
  }
  renderFoods();
  if (state.activeFoodId === foodId) updateModalFavButton(foodId);
}

function toggleCartFood(foodId) {
  const food = ALL_FOODS.find(f => f.id === foodId);
  if (!food) return;
  if (isInCart(foodId)) {
    state.cart = state.cart.filter(item => !(item.type === 'food' && item.id === foodId));
    showToast(`Đã bỏ "${food.name}" khỏi danh sách đi chợ.`);
  } else {
    state.cart.push({ type: 'food', id: food.id, label: food.name, detail: food.pairing });
    showToast(`Đã thêm "${food.name}" vào danh sách đi chợ.`);
  }
  savePrefs();
  renderDailyTrio();
  renderFoods();
  renderCartDrawer();
}

function addRecipeByIndex(foodId, recipeIndex) {
  const food = ALL_FOODS.find(f => f.id === foodId);
  if (!food || !food.recipes[recipeIndex]) return;
  const r = food.recipes[recipeIndex];
  const key = `${food.name}::${r.title}`;
  if (state.cart.some(i => i.key === key)) {
    showToast('Công thức này đã có trong danh sách đi chợ.');
    return;
  }
  state.cart.push({
    type: 'recipe',
    key,
    label: `${r.title} (${food.name})`,
    detail: r.ingredients.join(', ')
  });
  savePrefs();
  renderCartDrawer();
  showToast(`Đã thêm nguyên liệu món "${r.title}".`);
}

// Render lưới kho thực phẩm
function renderFoods() {
  const grid = document.getElementById('food-grid');
  const countEl = document.getElementById('food-result-count');
  const q = state.search.trim().toLowerCase();

  const filtered = ALL_FOODS.filter(food => {
    if (state.category !== 'all' && food.category !== state.category) return false;
    if (state.peakOnly && !food.peakSeasons.includes(state.season)) return false;
    if (state.favoritesOnly && !isFavorite(food.id)) return false;
    if (q) {
      const hay = [
        food.name,
        food.subtitle,
        food.tags.join(' '),
        food.pairing,
        food.summary,
        ...food.recipes.map(r => r.title)
      ].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  countEl.textContent = `Đang hiển thị ${filtered.length} thực phẩm (${filtered.length * 10} công thức nấu ăn)`;

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="sm:col-span-2 lg:col-span-3 bg-white rounded-3xl border border-stone-200 p-10 text-center space-y-2">
        <p class="font-bold text-stone-800">Không tìm thấy thực phẩm phù hợp.</p>
        <p class="text-xs text-stone-500">Thử xóa bộ lọc hoặc tìm từ khóa khác như “cá hồi”, “ổi”, “trà xanh”, “sữa”.</p>
        <button type="button" onclick="resetFilters()" class="mt-2 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold">Xem tất cả 15 thực phẩm</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((food, idx) => {
    const isPeak = food.peakSeasons.includes(state.season);
    const fav = isFavorite(food.id);
    const added = isInCart(food.id);

    return `
      <article class="food-card card-pop bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm flex flex-col cursor-pointer" style="animation-delay:${Math.min(idx * 40, 320)}ms" onclick="openFoodModal('${food.id}')">
        <div class="relative aspect-[4/3] bg-stone-100 overflow-hidden">
          <img src="${food.image}" alt="${food.name}" class="food-card-img w-full h-full object-cover" loading="lazy" onerror="this.onerror=null;this.src='${getFallbackSvg(food.name)}'" />
          <div class="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
            ${isPeak
              ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-700/95 text-white text-[11px] font-semibold shadow-sm">Rộ ${window.SEASONS[state.season].name}</span>`
              : `<span class="px-2.5 py-0.5 rounded-full bg-stone-800/80 text-white text-[11px] font-medium">Quanh năm</span>`
            }
          </div>
          <button type="button" onclick="event.stopPropagation(); toggleFavorite('${food.id}', this)" aria-label="Lưu yêu thích"
            class="btn-tactile absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition ${
              fav ? 'bg-amber-400 text-stone-950 star-pop' : 'bg-white/90 text-stone-500 hover:text-amber-600'
            }">
            ${fav ? '★' : '☆'}
          </button>
        </div>

        <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
          <div class="space-y-2">
            <div class="flex flex-wrap gap-1">
              ${food.tags.map(t => `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80">${t}</span>`).join('')}
            </div>
            <h4 class="font-bold text-stone-900 text-base leading-snug">${food.name}</h4>
            <p class="text-xs text-stone-600 leading-relaxed">${food.subtitle}</p>
            <p class="text-[11px] text-stone-500">${food.seasonLabel}</p>
          </div>

          <div class="flex items-center justify-between gap-2 pt-3 border-t border-stone-100">
            <span class="text-xs font-bold text-emerald-700 hover:underline">Xem 10 công thức →</span>
            <button type="button" onclick="event.stopPropagation(); toggleCartFood('${food.id}')"
              class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                added ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
              }">
              ${added ? '✓ Đã thêm' : '+ Đi chợ'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function resetFilters() {
  state.category = 'all';
  state.search = '';
  state.peakOnly = false;
  state.favoritesOnly = false;
  document.getElementById('food-search').value = '';
  document.getElementById('filter-peak-only').checked = false;
  document.getElementById('filter-favorites-only').checked = false;
  renderCategoryFilters();
  renderFoods();
}

// Render phần chất béo tốt, gia vị, tinh bột, sữa & cảnh báo
function renderGuides() {
  const pillarsEl = document.getElementById('health-pillars-grid');
  pillarsEl.innerHTML = window.HEALTH_PILLARS.map(p => {
    const badgeClass = p.accent === 'amber'
      ? 'bg-amber-50 text-amber-800 border-amber-200'
      : p.accent === 'stone'
        ? 'bg-stone-100 text-stone-800 border-stone-300'
        : 'bg-emerald-50 text-emerald-800 border-emerald-200';
    return `
      <article class="soft-card bg-white rounded-3xl border border-stone-200 p-5 sm:p-6 space-y-3 shadow-sm">
        <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badgeClass}">${p.badge}</span>
        <h4 class="text-base sm:text-lg font-bold text-stone-900">${p.title}</h4>
        <ul class="space-y-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
          ${p.points.map(pt => `<li class="flex gap-2"><span class="text-emerald-600 font-bold shrink-0">•</span><span>${pt}</span></li>`).join('')}
        </ul>
      </article>
    `;
  }).join('');

  const dairyEl = document.getElementById('dairy-guide-grid');
  dairyEl.innerHTML = window.DAIRY_CALCIUM_GUIDE.map(d => `
    <div class="rounded-2xl bg-sky-50/70 border border-sky-100 p-4 space-y-1.5">
      <h5 class="font-bold text-stone-900 text-sm">${d.name}</h5>
      <p class="text-xs font-semibold text-sky-800">Khẩu phần gợi ý: ${d.amount}</p>
      <p class="text-xs text-stone-600 leading-relaxed">${d.note}</p>
    </div>
  `).join('');

  const warnEl = document.getElementById('warnings-grid');
  warnEl.innerHTML = window.WARNINGS_COMPARE.map(w => `
    <article class="soft-card bg-white rounded-3xl border border-stone-200 p-5 space-y-3 shadow-sm">
      <h4 class="text-sm sm:text-base font-bold text-stone-900">${w.group}</h4>
      <div class="space-y-2 text-xs sm:text-sm">
        <div class="rounded-xl bg-rose-50 border border-rose-200 p-3 text-rose-950">
          <strong class="text-rose-800">Nên tránh / hạn chế:</strong> ${w.avoid}
        </div>
        <p class="text-stone-600 leading-relaxed px-1"><strong class="text-stone-800">Vì sao:</strong> ${w.why}</p>
        <div class="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-emerald-950">
          <strong class="text-emerald-800">Đổi sang tốt hơn:</strong> ${w.better}
        </div>
      </div>
    </article>
  `).join('');
}

// Thực đơn 7 ngày
function renderMealPlan() {
  const container = document.getElementById('meal-plan');
  const caption = document.getElementById('mode-caption');
  const isLowSalt = state.mode === 'low-salt';

  caption.textContent = isLowSalt
    ? 'Đang hiển thị: Chế độ ít đường & muối (phù hợp khi dùng corticoid, chú trọng Vitamin D & Canxi).'
    : 'Đang hiển thị: Ăn cân bằng hằng ngày (cá béo, rau xanh đậm, dầu ô liu, trái cây tươi theo mùa).';

  container.innerHTML = window.MEAL_PLAN.map(m => {
    const tip = isLowSalt
      ? `<p class="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mt-2"><strong>Lưu ý Corticoid hôm nay:</strong> Không chấm thêm nước mắm/muối ớt, bỏ hoàn toàn đường tinh luyện &amp; uống kèm 1 ly sữa không đường bổ sung Vitamin D/Canxi.</p>`
      : '';
    return `
      <div class="soft-card bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-2 shadow-sm">
        <div class="flex items-center justify-between border-b border-stone-100 pb-2">
          <h4 class="font-bold text-stone-900 text-sm sm:text-base">${m.day}</h4>
          <span class="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">3 bữa cân bằng</span>
        </div>
        <p class="text-xs sm:text-sm text-stone-700"><strong class="text-stone-900">Sáng:</strong> ${m.breakfast}</p>
        <p class="text-xs sm:text-sm text-stone-700"><strong class="text-stone-900">Trưa:</strong> ${m.lunch}</p>
        <p class="text-xs sm:text-sm text-stone-700"><strong class="text-stone-900">Tối:</strong> ${m.dinner}</p>
        ${tip}
      </div>
    `;
  }).join('');
}

function setMode(mode) {
  state.mode = mode;
  const stdBtn = document.getElementById('btn-mode-standard');
  const lowBtn = document.getElementById('btn-mode-low-salt');
  if (mode === 'standard') {
    stdBtn.className = 'px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-700 text-white shadow-sm hover:bg-emerald-800 transition';
    lowBtn.className = 'px-4 py-2.5 rounded-xl text-sm font-semibold bg-stone-100 text-stone-700 hover:bg-stone-200 transition';
  } else {
    lowBtn.className = 'px-4 py-2.5 rounded-xl text-sm font-semibold bg-amber-800 text-white shadow-sm hover:bg-amber-900 transition';
    stdBtn.className = 'px-4 py-2.5 rounded-xl text-sm font-semibold bg-stone-100 text-stone-700 hover:bg-stone-200 transition';
  }
  renderMealPlan();
}

// Modal chi tiết thực phẩm + 10 công thức
function updateModalFavButton(foodId) {
  const btn = document.getElementById('modal-fav-btn');
  const fav = isFavorite(foodId);
  btn.textContent = fav ? '★ Đã lưu yêu thích' : '☆ Lưu thực phẩm này';
  btn.className = fav
    ? 'px-3.5 py-2 rounded-xl text-xs font-semibold border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 transition'
    : 'px-3.5 py-2 rounded-xl text-xs font-semibold border border-stone-300 bg-white text-stone-800 hover:bg-stone-100 transition';
}

function renderModalRecipes(food, query = '') {
  const listEl = document.getElementById('modal-recipes-list');
  const countEl = document.getElementById('modal-recipe-count');
  const q = query.trim().toLowerCase();

  const matches = food.recipes
    .map((r, originalIdx) => ({ r, originalIdx }))
    .filter(({ r }) => {
      if (!q) return true;
      return [r.title, r.type, r.steps, r.ingredients.join(' '), r.benefit].join(' ').toLowerCase().includes(q);
    });

  countEl.textContent = `${matches.length}/${food.recipes.length} món`;

  if (!matches.length) {
    listEl.innerHTML = `<p class="text-xs text-stone-500 py-4 text-center">Không tìm thấy công thức khớp “${query}”.</p>`;
    return;
  }

  listEl.innerHTML = matches.map(({ r, originalIdx }, i) => {
    return `
      <details class="group rounded-2xl border border-stone-200 bg-stone-50/70 open:bg-white open:border-emerald-300 transition overflow-hidden" ${i === 0 && !q ? 'open' : ''}>
        <summary class="px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer select-none">
          <div class="flex items-start gap-3 min-w-0">
            <span class="shrink-0 w-7 h-7 rounded-lg bg-emerald-700 text-white text-xs font-bold flex items-center justify-center">${originalIdx + 1}</span>
            <div class="min-w-0">
              <div class="font-bold text-stone-900 text-sm leading-snug">${r.title}</div>
              <div class="flex flex-wrap items-center gap-2 mt-0.5 text-[11px] text-stone-500">
                <span class="px-2 py-0.5 rounded-full bg-white border border-stone-200 text-stone-700 font-medium">${r.type}</span>
                <span>⏱ ${r.time}</span>
              </div>
            </div>
          </div>
          <span class="chevron-icon shrink-0 text-stone-400 text-xs">▼</span>
        </summary>
        <div class="px-4 pb-4 pt-1 border-t border-stone-100 space-y-3 text-xs sm:text-sm">
          <div>
            <div class="font-semibold text-stone-900 mb-1">Nguyên liệu:</div>
            <div class="flex flex-wrap gap-1.5">
              ${r.ingredients.map(ing => `<span class="px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 text-xs">${ing}</span>`).join('')}
            </div>
          </div>
          <div>
            <div class="font-semibold text-stone-900 mb-0.5">Cách làm:</div>
            <p class="text-stone-700 leading-relaxed">${r.steps}</p>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
            <p class="text-xs text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-xl px-3 py-2 flex-1">
              <strong>Điểm cộng dinh dưỡng:</strong> ${r.benefit}
            </p>
            <button type="button" onclick="addRecipeByIndex('${food.id}', ${originalIdx})"
              class="shrink-0 px-3 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-800 text-xs font-semibold hover:bg-emerald-50 transition">
              + Gom nguyên liệu
            </button>
          </div>
        </div>
      </details>
    `;
  }).join('');
}

function openFoodModal(foodId) {
  const food = ALL_FOODS.find(f => f.id === foodId);
  if (!food) return;
  state.activeFoodId = foodId;

  const img = document.getElementById('modal-image');
  img.src = food.image;
  img.alt = food.name;
  img.onerror = function() { this.onerror = null; this.src = getFallbackSvg(food.name); };

  document.getElementById('modal-badges').innerHTML = [
    `<span class="px-2.5 py-0.5 rounded-full bg-emerald-600/95 text-white text-[11px] font-semibold">${food.seasonLabel}</span>`,
    ...food.tags.map(t => `<span class="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur text-white text-[10px] font-medium">${t}</span>`)
  ].join('');

  document.getElementById('modal-title').textContent = food.name;
  document.getElementById('modal-subtitle').textContent = food.subtitle;
  document.getElementById('modal-corticoid').textContent = food.corticoidSafe;
  document.getElementById('modal-lipid').textContent = food.lipidNote;
  document.getElementById('modal-pairing').textContent = food.pairing;
  document.getElementById('modal-summary').textContent = food.summary;
  document.getElementById('modal-shopping').textContent = food.shoppingTip;

  updateModalFavButton(food.id);
  document.getElementById('modal-fav-btn').onclick = () => toggleFavorite(food.id);
  document.getElementById('modal-add-cart-btn').onclick = () => toggleCartFood(food.id);

  const searchInput = document.getElementById('modal-recipe-search');
  searchInput.value = '';
  searchInput.oninput = (e) => renderModalRecipes(food, e.target.value);

  renderModalRecipes(food, '');
  document.getElementById('food-modal').classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
}

function closeFoodModal() {
  document.getElementById('food-modal').classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
  state.activeFoodId = null;
}

// Drawer danh sách đi chợ
function openCartDrawer() {
  renderCartDrawer();
  document.getElementById('cart-drawer').classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
}

function closeCartDrawer() {
  document.getElementById('cart-drawer').classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  savePrefs();
  renderDailyTrio();
  renderFoods();
  renderCartDrawer();
}

function clearCartItems() {
  state.cart = [];
  savePrefs();
  renderDailyTrio();
  renderFoods();
  renderCartDrawer();
  showToast('Đã xóa các mục tự thêm.');
}

function renderCartDrawer() {
  const container = document.getElementById('cart-items-container');
  const coreList = `
    <div class="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-1.5 text-xs text-emerald-950">
      <div class="font-bold text-emerald-900">Gợi ý giỏ hàng nền 7 ngày:</div>
      <p>• <strong>Cá béo &amp; đạm:</strong> Cá hồi, cá thu, ức gà bỏ da, đậu phụ</p>
      <p>• <strong>Rau &amp; quả mọng:</strong> Bông cải xanh, cải xoăn/bó xôi/rau ngót, dâu tây/việt quất</p>
      <p>• <strong>Trái cây hằng ngày:</strong> Ổi, táo, lê, thanh long/đu đủ</p>
      <p>• <strong>Chất béo &amp; gia vị:</strong> Dầu ô liu Extra Virgin, bơ, gừng, tỏi, nghệ, tiêu đen, thảo mộc</p>
      <p>• <strong>Tinh bột &amp; sữa:</strong> Gạo lứt, khoai lang, yến mạch, trà xanh, sữa không đường (Vitamin D &amp; Canxi)</p>
    </div>
  `;

  if (!state.cart.length) {
    container.innerHTML = coreList + `<p class="text-xs text-stone-500 text-center py-4">Bạn chưa thêm mục riêng nào. Bấm <strong>+ Đi chợ</strong> hoặc <strong>+ Gom nguyên liệu</strong> trong các công thức nhé.</p>`;
    return;
  }

  container.innerHTML = `
    <div class="space-y-2">
      <div class="text-xs font-bold uppercase tracking-wider text-stone-500">Mục bạn đã thêm (${state.cart.length})</div>
      ${state.cart.map((item, idx) => `
        <div class="rounded-xl border border-stone-200 bg-white p-3 flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-bold text-stone-900">${item.label}</div>
            <div class="text-[11px] text-stone-500 mt-0.5 leading-relaxed">${item.detail || ''}</div>
          </div>
          <button type="button" onclick="removeCartItem(${idx})" class="text-stone-400 hover:text-rose-600 text-xs font-bold shrink-0">✕</button>
        </div>
      `).join('')}
    </div>
    ${coreList}
  `;
}

function buildShoppingListText() {
  const lines = [
    'DANH SÁCH ĐI CHỢ — BẾP XANH THEO MÙA:',
    '- Cá béo & đạm: Cá hồi, cá thu, ức gà thả vườn bỏ da, đậu phụ trắng',
    '- Rau xanh đậm & quả mọng: Bông cải xanh, cải xoăn/bó xôi/rau ngót/cải xanh, dâu tây Đà Lạt/việt quất',
    '- Trái cây hằng ngày & theo mùa: Ổi, táo, lê, thanh long đỏ/đu đủ (lưu ý hỏi bác sĩ nếu ăn bưởi)',
    '- Chất béo tốt & gia vị: Dầu ô liu Extra Virgin, quả bơ, gừng, tỏi, nghệ tươi, tiêu đen, sả, thì là, hương thảo',
    '- Tinh bột chậm & đồ uống: Gạo lứt, khoai lang, yến mạch, trà xanh nguyên lá',
    '- Sữa không đường: Sữa tươi/sữa hạt không đường bổ sung Vitamin D & Canxi, sữa chua không đường'
  ];

  if (state.cart.length) {
    lines.push('', 'MỤC BẠN ĐÃ CHỌN THÊM:');
    state.cart.forEach(item => {
      lines.push(`- ${item.label}${item.detail ? `: ${item.detail}` : ''}`);
    });
  }
  return lines.join('\n');
}

async function copyShoppingList() {
  const text = buildShoppingListText();
  const feedback = document.getElementById('copy-feedback');
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    showToast('Đã sao chép danh sách đi chợ!');
    if (feedback) {
      feedback.textContent = 'Đã sao chép danh sách đi chợ vào bộ nhớ tạm.';
      feedback.classList.remove('hidden');
    }
  } catch (e) {
    showToast('Không thể tự sao chép trên trình duyệt này.');
  }
}

// Khởi tạo hiệu ứng cuộn trang, thanh tiến độ, active nav & nút lên đầu trang
function initVisualEffects() {
  const progressBar = document.getElementById('scroll-progress');
  const header = document.getElementById('site-header');
  const backBtn = document.getElementById('back-to-top');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks.map(a => document.getElementById(a.dataset.nav)).filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (header) header.classList.toggle('is-scrolled', scrollTop > 12);
    if (backBtn) backBtn.classList.toggle('is-hidden', scrollTop < 380);

    let currentId = '';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 160) currentId = sec.id;
    }
    navLinks.forEach(a => a.classList.toggle('is-active', a.dataset.nav === currentId));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backBtn) {
    backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Reveal sections smoothly on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }
}

// Khởi chạy sự kiện
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('shuffle-daily-btn').addEventListener('click', () => {
    const icon = document.getElementById('shuffle-icon');
    if (icon) {
      icon.classList.remove('spin-once');
      void icon.offsetWidth;
      icon.classList.add('spin-once');
    }
    state.dailySeedOffset += 1;
    renderDailyTrio();
    showToast('Đã gợi ý 3 thực phẩm tươi mới!');
  });

  document.getElementById('food-search').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderFoods();
  });

  document.getElementById('filter-peak-only').addEventListener('change', (e) => {
    state.peakOnly = e.target.checked;
    renderFoods();
  });

  document.getElementById('filter-favorites-only').addEventListener('change', (e) => {
    state.favoritesOnly = e.target.checked;
    renderFoods();
  });

  document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeFoodModal();
      closeCartDrawer();
    }
  });

  updateBadges();
  renderSeasonPanel();
  renderDailyTrio();
  renderCategoryFilters();
  renderFoods();
  renderGuides();
  renderMealPlan();
  initVisualEffects();
});

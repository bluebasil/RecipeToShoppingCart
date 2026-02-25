// ============================================================
//  Recipe Shopping Cart App — Application Logic
// ============================================================

// ── State ────────────────────────────────────────────────────
let state = {
  recipes:       [],   // { id, name, servings, link, notes }
  ingredients:   [],   // { id, name, preferredUOM }
  factlist:      [],   // { factId, ingredientId, measurement, uom, recipeId }
  conversions:   [],   // { from, to, rate }
  selected:      [],   // { recipeId, servings }
  cart:          [],   // { ingredientId, name, amount, uom }
  cartChecked:   {},   // { ingredientId: true/false }
  editTarget:    null, // used by modal
};

// ── Initialise ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initState();
  setupTabs();
  setupSubTabs();
  renderAll();
  setupEventListeners();
});

function initState() {
  const saved = loadAppData();
  if (saved) {
    state.recipes     = saved.recipes     || BASE_DATA.recipes;
    state.ingredients = saved.ingredients || BASE_DATA.ingredients;
    state.factlist    = saved.factlist    || BASE_DATA.factlist;
    state.conversions = saved.conversions || BASE_DATA.conversions;
    state.selected    = saved.selected    || [];
    state.cartChecked = saved.cartChecked || {};
    state.cart        = saved.cart        || [];
  } else {
    state.recipes     = JSON.parse(JSON.stringify(BASE_DATA.recipes));
    state.ingredients = JSON.parse(JSON.stringify(BASE_DATA.ingredients));
    state.factlist    = JSON.parse(JSON.stringify(BASE_DATA.factlist));
    state.conversions = JSON.parse(JSON.stringify(BASE_DATA.conversions));
  }
}

function persist() {
  saveAppData({
    recipes:     state.recipes,
    ingredients: state.ingredients,
    factlist:    state.factlist,
    conversions: state.conversions,
    selected:    state.selected,
    cartChecked: state.cartChecked,
    cart:        state.cart,
  });
}

// ── Tab navigation ───────────────────────────────────────────
function setupTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected','true');
      document.getElementById(`tab-${tab}`).classList.add('active');
    });
  });
}

function setupSubTabs() {
  document.querySelectorAll('.sub-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sub = btn.dataset.subtab;
      btn.closest('.manage-layout').querySelectorAll('.sub-tab-btn').forEach(b => b.classList.remove('active'));
      btn.closest('.manage-layout').querySelectorAll('.sub-tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`subtab-${sub}`).classList.add('active');
    });
  });
}

// ── Render all ───────────────────────────────────────────────
function renderAll() {
  renderRecipeGrid();
  renderSelectedPanel();
  renderCart();
  renderManageIngredients();
  renderManageRecipes();
  renderManageFactList();
  renderManageConversions();
  updateCartBadge();
}

// ── Recipe grid ──────────────────────────────────────────────
function renderRecipeGrid(filter = '') {
  const grid = document.getElementById('recipe-grid');
  const q = filter.toLowerCase().trim();
  const visible = state.recipes.filter(r => !q || r.name.toLowerCase().includes(q));

  if (visible.length === 0) {
    grid.innerHTML = '<p class="empty-msg" style="padding:2rem">No recipes found.</p>';
    return;
  }

  grid.innerHTML = visible.map(recipe => {
    const isSelected = state.selected.some(s => s.recipeId === recipe.id);
    const hasIngredients = state.factlist.some(f => f.recipeId === recipe.id);
    const btnClass = isSelected ? 'remove' : 'add';
    const btnLabel = isSelected ? '✓ Remove' : '+ Add';

    return `
      <div class="recipe-card${isSelected ? ' selected' : ''}${!hasIngredients ? ' no-ingredients' : ''}"
           data-recipe-id="${recipe.id}">
        <div class="recipe-name">${esc(recipe.name)}</div>
        <div class="recipe-meta">Base: ${recipe.servings} serving${recipe.servings !== 1 ? 's' : ''}</div>
        ${!hasIngredients ? '<span class="no-ingredients-tag">No ingredients yet</span>' : ''}
        ${recipe.notes ? `<div class="recipe-notes">${esc(recipe.notes)}</div>` : ''}
        <div class="recipe-card-footer">
          ${recipe.link ? `<a class="recipe-link" href="${esc(recipe.link)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">View Recipe ↗</a>` : '<span></span>'}
          <button class="recipe-add-btn ${btnClass}" data-recipe-id="${recipe.id}" onclick="event.stopPropagation(); toggleRecipeSelection(${recipe.id})">${btnLabel}</button>
        </div>
      </div>`;
  }).join('');
}

// ── Selection panel ──────────────────────────────────────────
function renderSelectedPanel() {
  const list = document.getElementById('selected-list');
  const btn  = document.getElementById('btn-generate');

  if (state.selected.length === 0) {
    list.innerHTML = '<p class="empty-msg">Click a recipe card to add it here.</p>';
    btn.disabled = true;
    return;
  }

  btn.disabled = false;

  list.innerHTML = state.selected.map(sel => {
    const recipe = state.recipes.find(r => r.id === sel.recipeId);
    if (!recipe) return '';
    return `
      <div class="selected-item">
        <div>
          <div class="selected-item-name">${esc(recipe.name)}</div>
          <div class="servings-label">servings</div>
        </div>
        <div class="servings-control">
          <button onclick="changeServings(${recipe.id}, -1)">−</button>
          <input type="number" min="1" max="99" value="${sel.servings}"
                 onchange="setServings(${recipe.id}, this.value)"
                 oninput="validateServingsInput(this)" />
          <button onclick="changeServings(${recipe.id}, 1)">+</button>
        </div>
        <button class="btn-remove-selected" onclick="removeFromSelection(${recipe.id})" title="Remove">×</button>
      </div>`;
  }).join('');
}

// ── Toggle recipe selection ───────────────────────────────────
function toggleRecipeSelection(recipeId) {
  const idx = state.selected.findIndex(s => s.recipeId === recipeId);
  if (idx >= 0) {
    state.selected.splice(idx, 1);
  } else {
    const recipe = state.recipes.find(r => r.id === recipeId);
    state.selected.push({ recipeId, servings: recipe ? recipe.servings : 4 });
  }
  persist();
  renderRecipeGrid(document.getElementById('recipe-search').value);
  renderSelectedPanel();
}

function removeFromSelection(recipeId) {
  state.selected = state.selected.filter(s => s.recipeId !== recipeId);
  persist();
  renderRecipeGrid(document.getElementById('recipe-search').value);
  renderSelectedPanel();
}

function changeServings(recipeId, delta) {
  const sel = state.selected.find(s => s.recipeId === recipeId);
  if (!sel) return;
  sel.servings = Math.max(1, (sel.servings || 1) + delta);
  persist();
  renderSelectedPanel();
}

function setServings(recipeId, val) {
  const sel = state.selected.find(s => s.recipeId === recipeId);
  if (!sel) return;
  const n = parseInt(val, 10);
  sel.servings = (isNaN(n) || n < 1) ? 1 : n;
  persist();
  renderSelectedPanel();
}

function validateServingsInput(input) {
  const n = parseInt(input.value, 10);
  if (isNaN(n) || n < 1) input.value = 1;
  if (n > 99) input.value = 99;
}

// ── Cart generation ───────────────────────────────────────────
function generateCart() {
  const agg = {}; // ingredientId -> { name, amount, uom }

  for (const sel of state.selected) {
    const recipe = state.recipes.find(r => r.id === sel.recipeId);
    if (!recipe) continue;
    const scale = sel.servings / (recipe.servings || 1);
    const facts = state.factlist.filter(f => f.recipeId === sel.recipeId);

    for (const fact of facts) {
      const ingredient = state.ingredients.find(i => i.id === fact.ingredientId);
      if (!ingredient) continue;
      const preferred = ingredient.preferredUOM;
      const scaled    = fact.measurement * scale;
      const amount    = convertAmount(scaled, fact.uom, preferred);

      if (agg[fact.ingredientId]) {
        agg[fact.ingredientId].amount += amount;
      } else {
        agg[fact.ingredientId] = { ingredientId: fact.ingredientId, name: ingredient.name, amount, uom: preferred };
      }
    }
  }

  state.cart = Object.values(agg).sort((a, b) => a.name.localeCompare(b.name));
  // Remove checked entries that no longer exist in cart
  const ids = new Set(state.cart.map(i => i.ingredientId));
  Object.keys(state.cartChecked).forEach(k => { if (!ids.has(parseInt(k, 10))) delete state.cartChecked[k]; });

  persist();
  renderCart();
  updateCartBadge();
  // Switch to cart tab
  document.querySelector('[data-tab="cart"]').click();
  toast(`Shopping cart generated — ${state.cart.length} item${state.cart.length !== 1 ? 's' : ''}!`);
}

function convertAmount(amount, from, to) {
  if (from === to) return amount;
  const conv = state.conversions.find(c => c.from === from && c.to === to);
  return conv ? amount * conv.rate : amount;
}

// ── Cart rendering ────────────────────────────────────────────
function renderCart() {
  const emptyEl   = document.getElementById('cart-empty');
  const contentEl = document.getElementById('cart-content');
  const needUl    = document.getElementById('cart-need');
  const haveUl    = document.getElementById('cart-have');
  const subtitle  = document.getElementById('cart-subtitle');

  if (state.cart.length === 0) {
    emptyEl.classList.remove('hidden');
    contentEl.classList.add('hidden');
    subtitle.textContent = '';
    return;
  }

  emptyEl.classList.add('hidden');
  contentEl.classList.remove('hidden');

  // Subtitle: which recipes
  if (state.selected.length > 0) {
    const names = state.selected.map(s => {
      const r = state.recipes.find(x => x.id === s.recipeId);
      return r ? `${r.name} (×${s.servings})` : '';
    }).filter(Boolean);
    subtitle.textContent = names.join(' · ');
  } else {
    subtitle.textContent = '';
  }

  const need = state.cart.filter(i => !state.cartChecked[i.ingredientId]);
  const have = state.cart.filter(i =>  state.cartChecked[i.ingredientId]);

  document.getElementById('need-count').textContent = need.length;
  document.getElementById('have-count').textContent = have.length;

  needUl.innerHTML = need.map(item => cartItemHTML(item, false)).join('');
  haveUl.innerHTML = have.map(item => cartItemHTML(item, true)).join('');
}

function cartItemHTML(item, checked) {
  return `
    <li class="cart-item${checked ? ' checked' : ''}" data-id="${item.ingredientId}">
      <input type="checkbox" ${checked ? 'checked' : ''}
             onchange="toggleCartItem(${item.ingredientId})"
             aria-label="${esc(item.name)}" />
      <span class="cart-item-name">${esc(item.name)}</span>
      <span class="cart-item-amount">${formatAmount(item.amount)} ${esc(item.uom)}</span>
    </li>`;
}

function toggleCartItem(ingredientId) {
  state.cartChecked[ingredientId] = !state.cartChecked[ingredientId];
  persist();
  renderCart();
}

function checkAll() {
  state.cart.forEach(i => { state.cartChecked[i.ingredientId] = true; });
  persist(); renderCart();
}

function uncheckAll() {
  state.cartChecked = {};
  persist(); renderCart();
}

function clearCart() {
  if (!confirm('Clear the shopping cart?')) return;
  state.cart = [];
  state.cartChecked = {};
  persist();
  renderCart();
  updateCartBadge();
  toast('Cart cleared.');
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  const count = state.cart.filter(i => !state.cartChecked[i.ingredientId]).length;
  badge.textContent = count;
  badge.classList.toggle('hidden', count === 0);
}

// ── Manage: Ingredients ───────────────────────────────────────
function renderManageIngredients(filter = '') {
  const tbody = document.querySelector('#table-ingredients tbody');
  const q = filter.toLowerCase().trim();
  const visible = state.ingredients.filter(i => !q || i.name.toLowerCase().includes(q));
  const uoms = allUOMs();

  tbody.innerHTML = visible.map(ing => `
    <tr>
      <td>${ing.id}</td>
      <td>${esc(ing.name)}</td>
      <td>${esc(ing.preferredUOM)}</td>
      <td class="actions">
        <button class="btn-table" onclick="editIngredient(${ing.id})">Edit</button>
        <button class="btn-table del" onclick="deleteIngredient(${ing.id})">Delete</button>
      </td>
    </tr>`).join('') || '<tr><td colspan="4" style="color:#999;text-align:center;padding:1rem">No ingredients found.</td></tr>';

  // Also refresh factlist recipe-ingredient dropdown
  refreshFactlistIngredientDropdown();
}

function editIngredient(id) {
  const ing = state.ingredients.find(i => i.id === id);
  if (!ing) return;
  const uoms = allUOMs();
  openModal('Edit Ingredient', `
    <div class="form-group"><label>Ingredient Name</label>
      <input id="f-name" value="${esc(ing.name)}" placeholder="e.g. Olive Oil" /></div>
    <div class="form-group"><label>Preferred Unit</label>
      <select id="f-uom">${uomOptions(uoms, ing.preferredUOM)}</select>
      <span class="form-hint">Or type a new unit in the field above by using "Other" if needed.</span>
    </div>`,
    () => {
      const name = document.getElementById('f-name').value.trim();
      const uom  = document.getElementById('f-uom').value.trim();
      if (!name) return alert('Name is required.');
      ing.name = name;
      ing.preferredUOM = uom;
      persist(); renderManageIngredients(document.getElementById('ing-search').value); closeModal();
      toast('Ingredient updated.');
    }
  );
  state.editTarget = id;
}

function deleteIngredient(id) {
  const ing = state.ingredients.find(i => i.id === id);
  if (!ing) return;
  const usedIn = state.factlist.filter(f => f.ingredientId === id).length;
  const msg = usedIn > 0
    ? `Delete "${ing.name}"? It is used in ${usedIn} recipe ingredient(s) — those will also be removed.`
    : `Delete "${ing.name}"?`;
  if (!confirm(msg)) return;
  state.ingredients = state.ingredients.filter(i => i.id !== id);
  if (usedIn > 0) state.factlist = state.factlist.filter(f => f.ingredientId !== id);
  persist(); renderManageIngredients(); renderManageFactList();
  toast('Ingredient deleted.');
}

function addIngredient() {
  const uoms = allUOMs();
  openModal('Add Ingredient', `
    <div class="form-group"><label>Ingredient Name</label>
      <input id="f-name" placeholder="e.g. Cumin Seeds" autofocus /></div>
    <div class="form-group"><label>Preferred Unit</label>
      <select id="f-uom">${uomOptions(uoms, 'gram')}</select></div>`,
    () => {
      const name = document.getElementById('f-name').value.trim();
      const uom  = document.getElementById('f-uom').value.trim();
      if (!name) return alert('Name is required.');
      if (state.ingredients.some(i => i.name.toLowerCase() === name.toLowerCase())) {
        return alert('An ingredient with this name already exists.');
      }
      const id = getNextId(state.ingredients);
      state.ingredients.push({ id, name, preferredUOM: uom });
      state.ingredients.sort((a, b) => a.name.localeCompare(b.name));
      persist(); renderManageIngredients(); closeModal();
      toast(`"${name}" added!`);
    }
  );
}

// ── Manage: Recipes ───────────────────────────────────────────
function renderManageRecipes() {
  const tbody = document.querySelector('#table-recipes tbody');
  tbody.innerHTML = state.recipes.map(r => `
    <tr>
      <td>${r.id}</td>
      <td>${esc(r.name)}</td>
      <td style="text-align:center">${r.servings}</td>
      <td>${r.link ? `<a href="${esc(r.link)}" target="_blank" rel="noopener" style="color:var(--green);font-size:.82rem">Open ↗</a>` : '—'}</td>
      <td style="max-width:220px;font-size:.82rem;color:#666">${esc(r.notes || '')}</td>
      <td class="actions">
        <button class="btn-table" onclick="editRecipe(${r.id})">Edit</button>
        <button class="btn-table del" onclick="deleteRecipe(${r.id})">Delete</button>
      </td>
    </tr>`).join('');

  // Refresh factlist recipe filter
  const sel = document.getElementById('factlist-recipe-filter');
  const cur = sel.value;
  sel.innerHTML = '<option value="">— All Recipes —</option>' +
    state.recipes.map(r => `<option value="${r.id}"${String(r.id) === cur ? ' selected' : ''}>${esc(r.name)}</option>`).join('');
}

function editRecipe(id) {
  const r = state.recipes.find(x => x.id === id);
  if (!r) return;
  openModal('Edit Recipe', `
    <div class="form-group"><label>Recipe Name</label>
      <input id="f-name" value="${esc(r.name)}" /></div>
    <div class="form-group"><label>Base Servings</label>
      <input id="f-srv" type="number" min="1" max="99" value="${r.servings}" /></div>
    <div class="form-group"><label>Link (optional)</label>
      <input id="f-link" type="url" value="${esc(r.link || '')}" placeholder="https://…" /></div>
    <div class="form-group"><label>Notes (optional)</label>
      <textarea id="f-notes">${esc(r.notes || '')}</textarea></div>`,
    () => {
      const name = document.getElementById('f-name').value.trim();
      const srv  = parseInt(document.getElementById('f-srv').value, 10);
      if (!name) return alert('Name is required.');
      r.name    = name;
      r.servings = isNaN(srv) || srv < 1 ? 1 : srv;
      r.link    = document.getElementById('f-link').value.trim();
      r.notes   = document.getElementById('f-notes').value.trim();
      persist(); renderManageRecipes(); renderRecipeGrid(); closeModal();
      toast('Recipe updated.');
    }
  );
}

function deleteRecipe(id) {
  const r = state.recipes.find(x => x.id === id);
  if (!r) return;
  const factsCount = state.factlist.filter(f => f.recipeId === id).length;
  const msg = `Delete "${r.name}"?` + (factsCount > 0 ? ` This will also remove ${factsCount} ingredient entr${factsCount===1?'y':'ies'}.` : '');
  if (!confirm(msg)) return;
  state.recipes  = state.recipes.filter(x => x.id !== id);
  state.factlist = state.factlist.filter(f => f.recipeId !== id);
  state.selected = state.selected.filter(s => s.recipeId !== id);
  persist(); renderAll(); toast('Recipe deleted.');
}

function addRecipe() {
  openModal('Add Recipe', `
    <div class="form-group"><label>Recipe Name</label>
      <input id="f-name" placeholder="e.g. Lentil Soup" autofocus /></div>
    <div class="form-group"><label>Base Servings</label>
      <input id="f-srv" type="number" min="1" max="99" value="4" /></div>
    <div class="form-group"><label>Link (optional)</label>
      <input id="f-link" type="url" placeholder="https://…" /></div>
    <div class="form-group"><label>Notes (optional)</label>
      <textarea id="f-notes" placeholder="Any notes…"></textarea></div>`,
    () => {
      const name = document.getElementById('f-name').value.trim();
      const srv  = parseInt(document.getElementById('f-srv').value, 10);
      if (!name) return alert('Name is required.');
      const id = getNextId(state.recipes);
      state.recipes.push({
        id, name,
        servings: isNaN(srv) || srv < 1 ? 4 : srv,
        link:  document.getElementById('f-link').value.trim(),
        notes: document.getElementById('f-notes').value.trim(),
      });
      persist(); renderManageRecipes(); renderRecipeGrid(); closeModal();
      toast(`"${name}" added!`);
    }
  );
}

// ── Manage: Fact List (Recipe Ingredients) ───────────────────
function renderManageFactList(recipeFilter) {
  const tbody = document.querySelector('#table-factlist tbody');
  const rf = recipeFilter !== undefined ? recipeFilter : document.getElementById('factlist-recipe-filter').value;
  const visible = rf
    ? state.factlist.filter(f => String(f.recipeId) === String(rf))
    : state.factlist;

  tbody.innerHTML = visible.map(f => {
    const r = state.recipes.find(x => x.id === f.recipeId);
    const i = state.ingredients.find(x => x.id === f.ingredientId);
    return `<tr>
      <td>${f.factId}</td>
      <td>${r ? esc(r.name) : `ID ${f.recipeId}`}</td>
      <td>${i ? esc(i.name) : `ID ${f.ingredientId}`}</td>
      <td>${formatAmount(f.measurement)}</td>
      <td>${esc(f.uom)}</td>
      <td class="actions">
        <button class="btn-table" onclick="editFactItem(${f.factId})">Edit</button>
        <button class="btn-table del" onclick="deleteFactItem(${f.factId})">Delete</button>
      </td>
    </tr>`;
  }).join('') || '<tr><td colspan="6" style="color:#999;text-align:center;padding:1rem">No entries found.</td></tr>';
}

function editFactItem(factId) {
  const f = state.factlist.find(x => x.factId === factId);
  if (!f) return;
  const uoms = allUOMs();
  openModal('Edit Recipe Ingredient', `
    <div class="form-group"><label>Recipe</label>
      <select id="f-recipe">${state.recipes.map(r => `<option value="${r.id}"${r.id === f.recipeId ? ' selected' : ''}>${esc(r.name)}</option>`).join('')}</select></div>
    <div class="form-group"><label>Ingredient</label>
      <select id="f-ing">${state.ingredients.sort((a,b)=>a.name.localeCompare(b.name)).map(i => `<option value="${i.id}"${i.id === f.ingredientId ? ' selected' : ''}>${esc(i.name)}</option>`).join('')}</select></div>
    <div class="form-group"><label>Amount</label>
      <input id="f-amt" type="number" min="0.001" step="any" value="${f.measurement}" /></div>
    <div class="form-group"><label>Unit</label>
      <select id="f-uom">${uomOptions(uoms, f.uom)}</select></div>`,
    () => {
      const rid = parseInt(document.getElementById('f-recipe').value, 10);
      const iid = parseInt(document.getElementById('f-ing').value, 10);
      const amt = parseFloat(document.getElementById('f-amt').value);
      const uom = document.getElementById('f-uom').value;
      if (isNaN(amt) || amt <= 0) return alert('Amount must be a positive number.');
      f.recipeId = rid; f.ingredientId = iid; f.measurement = amt; f.uom = uom;
      persist(); renderManageFactList(); closeModal();
      toast('Entry updated.');
    }
  );
}

function deleteFactItem(factId) {
  if (!confirm('Remove this ingredient from the recipe?')) return;
  state.factlist = state.factlist.filter(f => f.factId !== factId);
  persist(); renderManageFactList();
  toast('Entry deleted.');
}

function addFactItem() {
  if (state.recipes.length === 0)     return alert('Add a recipe first.');
  if (state.ingredients.length === 0) return alert('Add an ingredient first.');
  const uoms = allUOMs();
  const filterRecipeId = document.getElementById('factlist-recipe-filter').value;
  openModal('Add Ingredient to Recipe', `
    <div class="form-group"><label>Recipe</label>
      <select id="f-recipe">${state.recipes.map(r => `<option value="${r.id}"${String(r.id) === filterRecipeId ? ' selected' : ''}>${esc(r.name)}</option>`).join('')}</select></div>
    <div class="form-group"><label>Ingredient</label>
      <select id="f-ing">${state.ingredients.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(i => `<option value="${i.id}">${esc(i.name)}</option>`).join('')}</select></div>
    <div class="form-group"><label>Amount</label>
      <input id="f-amt" type="number" min="0.001" step="any" placeholder="e.g. 2" autofocus /></div>
    <div class="form-group"><label>Unit</label>
      <select id="f-uom">${uomOptions(uoms, 'gram')}</select></div>`,
    () => {
      const rid = parseInt(document.getElementById('f-recipe').value, 10);
      const iid = parseInt(document.getElementById('f-ing').value, 10);
      const amt = parseFloat(document.getElementById('f-amt').value);
      const uom = document.getElementById('f-uom').value;
      if (isNaN(amt) || amt <= 0) return alert('Amount must be a positive number.');
      const id = getNextId(state.factlist.map(f => ({ id: f.factId })));
      state.factlist.push({ factId: id, ingredientId: iid, measurement: amt, uom, recipeId: rid });
      persist(); renderManageFactList(); closeModal();
      const ing = state.ingredients.find(i => i.id === iid);
      const rec = state.recipes.find(r => r.id === rid);
      toast(`Added ${ing ? ing.name : ''} to ${rec ? rec.name : ''}.`);
    }
  );
}

function refreshFactlistIngredientDropdown() {
  // Called when ingredients change, but factlist filter uses recipe select — no action needed here
}

// ── Manage: Conversions ───────────────────────────────────────
function renderManageConversions() {
  const tbody = document.querySelector('#table-conversions tbody');
  tbody.innerHTML = state.conversions.map((c, idx) => `
    <tr>
      <td>${esc(c.from)}</td>
      <td>${esc(c.to)}</td>
      <td>${c.rate}</td>
      <td class="actions">
        <button class="btn-table" onclick="editConversion(${idx})">Edit</button>
        <button class="btn-table del" onclick="deleteConversion(${idx})">Delete</button>
      </td>
    </tr>`).join('');
}

function editConversion(idx) {
  const c = state.conversions[idx];
  if (!c) return;
  const uoms = allUOMs();
  openModal('Edit Conversion', `
    <div class="form-group"><label>From Unit</label>
      <select id="f-from">${uomOptions(uoms, c.from)}</select></div>
    <div class="form-group"><label>To Unit</label>
      <select id="f-to">${uomOptions(uoms, c.to)}</select></div>
    <div class="form-group"><label>Rate (1 From = ? To)</label>
      <input id="f-rate" type="number" min="0.0001" step="any" value="${c.rate}" /></div>`,
    () => {
      const from = document.getElementById('f-from').value;
      const to   = document.getElementById('f-to').value;
      const rate = parseFloat(document.getElementById('f-rate').value);
      if (isNaN(rate) || rate <= 0) return alert('Rate must be a positive number.');
      state.conversions[idx] = { from, to, rate };
      persist(); renderManageConversions(); closeModal();
      toast('Conversion updated.');
    }
  );
}

function deleteConversion(idx) {
  const c = state.conversions[idx];
  if (!confirm(`Delete conversion ${c.from} → ${c.to}?`)) return;
  state.conversions.splice(idx, 1);
  persist(); renderManageConversions();
  toast('Conversion deleted.');
}

function addConversion() {
  const uoms = allUOMs();
  openModal('Add Conversion', `
    <div class="form-group"><label>From Unit</label>
      <select id="f-from">${uomOptions(uoms, 'tsp')}</select>
      <span class="form-hint">If your unit isn't listed, add an ingredient first using that unit, then return here.</span></div>
    <div class="form-group"><label>To Unit</label>
      <select id="f-to">${uomOptions(uoms, 'tbsp')}</select></div>
    <div class="form-group"><label>Rate (1 From = ? To)</label>
      <input id="f-rate" type="number" min="0.0001" step="any" placeholder="e.g. 0.333" autofocus /></div>`,
    () => {
      const from = document.getElementById('f-from').value;
      const to   = document.getElementById('f-to').value;
      const rate = parseFloat(document.getElementById('f-rate').value);
      if (isNaN(rate) || rate <= 0) return alert('Rate must be a positive number.');
      if (state.conversions.some(c => c.from === from && c.to === to)) {
        return alert('A conversion for these units already exists. Edit the existing one instead.');
      }
      state.conversions.push({ from, to, rate });
      persist(); renderManageConversions(); closeModal();
      toast(`Conversion ${from} → ${to} added.`);
    }
  );
}

// ── Modal helpers ─────────────────────────────────────────────
let modalSaveCallback = null;

function openModal(title, bodyHTML, onSave) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML    = bodyHTML;
  document.getElementById('modal-overlay').classList.remove('hidden');
  modalSaveCallback = onSave;
  // Focus first input
  requestAnimationFrame(() => {
    const first = document.querySelector('#modal-body input, #modal-body select, #modal-body textarea');
    if (first) first.focus();
  });
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  modalSaveCallback = null;
}

// ── UOM helpers ───────────────────────────────────────────────
function allUOMs() {
  const set = new Set();
  state.ingredients.forEach(i => set.add(i.preferredUOM));
  state.factlist.forEach(f => set.add(f.uom));
  state.conversions.forEach(c => { set.add(c.from); set.add(c.to); });
  return [...set].filter(Boolean).sort();
}

function uomOptions(uoms, selected) {
  return uoms.map(u => `<option value="${esc(u)}"${u === selected ? ' selected' : ''}>${esc(u)}</option>`).join('');
}

// ── Formatting ────────────────────────────────────────────────
function formatAmount(n) {
  if (n === null || n === undefined || isNaN(n)) return '?';
  if (Number.isInteger(n)) return String(n);
  // Round to 2 decimal places, strip trailing zeros
  const rounded = Math.round(n * 100) / 100;
  return rounded % 1 === 0 ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, '');
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Toast notifications ───────────────────────────────────────
let toastTimer = null;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
}

// ── Event listeners ───────────────────────────────────────────
function setupEventListeners() {
  // Recipe search
  document.getElementById('recipe-search').addEventListener('input', e => {
    renderRecipeGrid(e.target.value);
  });

  // Generate cart
  document.getElementById('btn-generate').addEventListener('click', generateCart);

  // Cart actions
  document.getElementById('btn-check-all').addEventListener('click', checkAll);
  document.getElementById('btn-uncheck-all').addEventListener('click', uncheckAll);
  document.getElementById('btn-clear-cart').addEventListener('click', clearCart);
  document.getElementById('btn-print').addEventListener('click', () => window.print());

  // Manage — add buttons
  document.getElementById('btn-add-ingredient').addEventListener('click', addIngredient);
  document.getElementById('btn-add-recipe').addEventListener('click', addRecipe);
  document.getElementById('btn-add-factlist').addEventListener('click', addFactItem);
  document.getElementById('btn-add-conversion').addEventListener('click', addConversion);

  // Ingredient search
  document.getElementById('ing-search').addEventListener('input', e => {
    renderManageIngredients(e.target.value);
  });

  // Factlist recipe filter
  document.getElementById('factlist-recipe-filter').addEventListener('change', e => {
    renderManageFactList(e.target.value);
  });

  // Modal close/save
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-cancel').addEventListener('click', closeModal);
  document.getElementById('modal-save').addEventListener('click', () => {
    if (modalSaveCallback) modalSaveCallback();
  });
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });
  // Save on Enter in modal inputs
  document.getElementById('modal-body').addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      if (modalSaveCallback) modalSaveCallback();
    }
  });

  // Recipe card clicks (delegate)
  document.getElementById('recipe-grid').addEventListener('click', e => {
    const card = e.target.closest('.recipe-card');
    if (!card || e.target.tagName === 'A' || e.target.tagName === 'BUTTON') return;
    const id = parseInt(card.dataset.recipeId, 10);
    if (id) toggleRecipeSelection(id);
  });
}

'use strict';

const cardsContainer = document.getElementById('cards');
const filterInput = document.getElementById('filterName');
const companyContainer = document.getElementById('companyFilters');
const cityContainer = document.getElementById('cityFilters');
const btnCargar = document.getElementById('btnCargar');
const btnClear = document.getElementById('btnClear');
const btnReset = document.getElementById('btnReset');
const hint = document.getElementById('hint');
const tooltip = document.getElementById('globalTooltip');

class UsersService {
  constructor() {
    this.users = [];
  }
  
  async init() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    this.users = await res.json();
  }

  crearAvatar(user) {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`;
  }

  renderUsers(users) {
    cardsContainer.innerHTML = '';
    document.getElementById('counter').textContent =
      `Mostrando ${users.length} de ${this.users.length} usuarios`;

    users.forEach(user => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <img src="${this.crearAvatar(user)}">
        <h3>${user.name}</h3>
        <p>${user.address.city}</p>
        <p>${user.company.name}</p>
        <p>${user.email}</p>
      `;
      cardsContainer.appendChild(card);
    });
  }

  obtenerEmpresasUnicas() {
    return [...new Set(this.users.map(u => u.company.name))];
  }

  obtenerCiudadesUnicas() {
    return [...new Set(this.users.map(u => u.address.city))];
  }
}

const svc = new UsersService();

/* CARGAR */
btnCargar.addEventListener('click', async () => {
  cardsContainer.innerHTML = `<p>🔄 Consultando usuarios...</p>`;
  await new Promise(r => setTimeout(r, 1200));

  await svc.init();
  svc.renderUsers(svc.users);

  hint.style.opacity = '0';
  filterInput.disabled = false;

  renderCompanyFilters(svc.obtenerEmpresasUnicas());
  renderCityFilters(svc.obtenerCiudadesUnicas());

  btnCargar.disabled = true;
  btnCargar.classList.add('disabled');
});

/* TOOLTIP */
btnCargar.addEventListener('mouseenter', () => {
  if (!btnCargar.classList.contains('disabled')) return;
  const r = btnCargar.getBoundingClientRect();
  tooltip.textContent = btnCargar.dataset.tooltip;
  tooltip.style.top = `${r.top + r.height / 2}px`;
  tooltip.style.left = `${r.right + 10}px`;
  tooltip.classList.add('show');
});

btnCargar.addEventListener('mouseleave', () => {
  tooltip.classList.remove('show');
});

/* RESET */
btnReset.addEventListener('click', () => {
  cardsContainer.innerHTML = '';
  filterInput.value = '';
  filterInput.disabled = true;
  companyContainer.innerHTML = '';
  cityContainer.innerHTML = '';
  svc.users = [];

  btnCargar.disabled = false;
  btnCargar.classList.remove('disabled');

  hint.style.opacity = '1';
  document.getElementById('counter').textContent = '';
});

/* FILTROS */
function renderCompanyFilters(list) {
  companyContainer.innerHTML = '';
  list.forEach(e => {
    companyContainer.innerHTML += `
      <label>
        <input type="checkbox" value="${e}">
        ${e}
      </label>
    `;
  });
}

function renderCityFilters(list) {
  cityContainer.innerHTML = '';
  list.forEach(c => {
    cityContainer.innerHTML += `
      <label>
        <input type="checkbox" value="${c}">
        ${c}
      </label>
    `;
  });
}

function aplicarFiltros() {
  let resultado = [...svc.users];

  // 🔍 filtro por nombre
  const texto = filterInput.value.toLowerCase();
  if (texto) {
    resultado = resultado.filter(u =>
      u.name.toLowerCase().includes(texto)
    );
  }

  // 🏢 empresas seleccionadas
  const empresas = [...companyContainer.querySelectorAll('input:checked')]
    .map(cb => cb.value);

  if (empresas.length) {
    resultado = resultado.filter(u =>
      empresas.includes(u.company.name)
    );
  }

  // 🌍 ciudades seleccionadas
  const ciudades = [...cityContainer.querySelectorAll('input:checked')]
    .map(cb => cb.value);

  if (ciudades.length) {
    resultado = resultado.filter(u =>
      ciudades.includes(u.address.city)
    );
  }

  svc.renderUsers(resultado);
}

filterInput.addEventListener('input', aplicarFiltros);
companyContainer.addEventListener('change', aplicarFiltros);
cityContainer.addEventListener('change', aplicarFiltros);




/* LIMPIAR FILTROS */
btnClear.addEventListener('click', () => {
  // 1️⃣ limpiar input de búsqueda
  filterInput.value = '';

  // 2️⃣ desmarcar todos los checkbox
  document
    .querySelectorAll('.filter-content input[type="checkbox"]')
    .forEach(cb => cb.checked = false);

  // 3️⃣ volver a mostrar todos los usuarios
  svc.renderUsers(svc.users);

  // 4️⃣ actualizar contador (ya lo hace renderUsers)


});

/* TOGGLE FILTROS */
document.querySelectorAll('.filter-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.filter-group').classList.toggle('open');
  });
});

/* TOGGLE SIDEBAR (RESPONSIVE) */
const toggleBtn = document.getElementById('toggleFilters');
const sidebar = document.querySelector('.sidebar');

/* Abrir sidebar */
toggleBtn.addEventListener('click', (e) => {
  e.stopPropagation();

  sidebar.classList.add('open');
  document.body.classList.add('sidebar-open');

  toggleBtn.classList.add('hidden');
});


/* Cerrar al hacer click fuera */
document.addEventListener('click', (e) => {
  if (
    sidebar.classList.contains('open') &&
    !sidebar.contains(e.target) &&
    !toggleBtn.contains(e.target)
  ) {
    sidebar.classList.remove('open');
    document.body.classList.remove('sidebar-open');

    toggleBtn.classList.remove('hidden');
  }
});


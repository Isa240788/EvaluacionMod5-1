'use strict';

/* =====================================================
   CANAL DE SALIDA
   -----------------------------------------------------
   Usamos un div como “pantalla” para mostrar resultados.
   print() decide cómo renderizar la información:
   - string → HTML directo
   - objeto → pares clave/valor formateados
   ===================================================== */

const out = document.getElementById('output');

const print = (data) => {
  // Limpiamos el contenido anterior
  out.innerHTML = '';

  // Si es texto plano, lo insertamos tal cual
  if (typeof data === 'string') {
    out.innerHTML = data;
    return;
  }

  // Si es un objeto, lo recorremos y lo mostramos bonito
  out.innerHTML = Object.entries(data)
    .map(([key, value]) => `<p><strong>${key}:</strong> ${value}</p>`)
    .join('');
};


/* =====================================================
   CLASE USERS SERVICE
   -----------------------------------------------------
   Encapsula:
   - la obtención de datos (fetch)
   - la lógica de búsqueda
   - la presentación de resultados
   ===================================================== */

class UsersService {
  constructor() {
    // Estado interno: aquí se guardan los usuarios cargados
    this.users = [];
  }

  // 👇 MÉTODO REUTILIZABLE PARA AVATAR
  crearAvatar(user) {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`;
  }


  /* -----------------------------------------------
     INIT (ASINCRONÍA)
     ------------------------------------------------
     Separa la carga de datos del constructor.
     Así evitamos errores si alguien usa métodos
     antes de que el fetch termine.
     ----------------------------------------------- */
  async init() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    this.users = await res.json();
  }

  /* =================================================
     MÉTODO 1: LISTAR NOMBRES
     -------------------------------------------------
     No pide datos al usuario.
     Recorre todo el array y muestra los nombres.
     ================================================= */
  listarNombres() {
    if (this.users.length === 0) {
      print('Usuarios no cargados');
      return;
    }

    const nombres = this.users.map(user => user.name);
    print(nombres.join('<br>'));
  }

  /* =================================================
     MÉTODO AUXILIAR (CLAVE DEL DISEÑO)
     -------------------------------------------------
     Centraliza:
     - validación de datos cargados
     - solicitud del nombre (SweetAlert)
     - búsqueda del usuario
     
     Devuelve:
     - un usuario si lo encuentra
     - null si falla algo
     ================================================= */
  async obtenerUsuarioPorNombre() {
    // Validamos que los usuarios ya estén cargados
    if (this.users.length === 0) {
      print('Usuarios no cargados');
      return null;
    }

    // Pedimos el texto al usuario con SweetAlert
    const { value: textoIngresado } = await Swal.fire({
      title: 'Buscar usuario',
      input: 'text',
      inputLabel: 'Ingrese parte del nombre',
      inputPlaceholder: 'Ej: leanne',
      showCancelButton: true,
      confirmButtonText: 'Buscar',
      cancelButtonText: 'Cancelar'
    });

    // Cancelado o input vacío
    if (!textoIngresado || !textoIngresado.trim()) {
      return null;
    }

    // Normalizamos el texto para búsqueda flexible
    const texto = textoIngresado.trim().toLowerCase();

    // Buscamos TODAS las coincidencias
    const coincidencias = this.users.filter(u =>
      u.name.toLowerCase().includes(texto)
    );

    // Ninguna coincidencia
    if (coincidencias.length === 0) {
      await Swal.fire({
        icon: 'error',
        title: 'Usuario no encontrado',
        text: 'No hay coincidencias con ese nombre'
      });
      return null;
    }

    // Varias coincidencias (UX informativa)
    if (coincidencias.length > 1) {
      const lista = coincidencias
        .map((u, i) => `${i + 1}. ${u.name}`)
        .join('<br>');

      await Swal.fire({
        icon: 'info',
        title: 'Varios resultados encontrados',
        html: `
          <p>Se encontraron varios usuarios:</p>
          ${lista}
          <br><br>
          <small>Se seleccionará el primero automáticamente.</small>
        `
      });
    }

    // Retornamos el primer usuario coincidente
    return coincidencias[0];
  }

  renderHeaderUsuario(user) {
    const avatar = this.crearAvatar(user);

    return `
      <div class="user-header">
        <img src="${avatar}" alt="Avatar de ${user.name}" width="120">
        <h3>${user.name}</h3>
      </div>
    `;
  }


  /* =================================================
     INFO BÁSICA
     -------------------------------------------------
     Usa el método auxiliar.
     Solo muestra username y email.
     ================================================= */
  async mostrarInfoBasicaPorNombre() {
    const user = await this.obtenerUsuarioPorNombre();
    if (!user) return;

    print(`
      ${this.renderHeaderUsuario(user)}
      <p><strong>Username:</strong> ${user.username}</p>
      <p><strong>Email:</strong> ${user.email}</p>
    `);
  }

  /* =================================================
     DIRECCIÓN
     -------------------------------------------------
     Renderizado manual para mejor experiencia visual.
     ================================================= */
  async mostrarDireccionPorNombre() {
    const user = await this.obtenerUsuarioPorNombre();
    if (!user) return;

    const a = user.address;

    print(`
      ${this.renderHeaderUsuario(user)}
      <h4>📍 Dirección</h4>
      <p><strong>Calle:</strong> ${a.street}</p>
      <p><strong>Suite:</strong> ${a.suite}</p>
      <p><strong>Ciudad:</strong> ${a.city}</p>
      <p><strong>ZIP:</strong> ${a.zipcode}</p>
    `);
  }


  /* =================================================
     INFO AVANZADA
     -------------------------------------------------
     Teléfono, web y compañía completa.
     ================================================= */
  async mostrarInfoAvanzadaPorNombre() {
    const user = await this.obtenerUsuarioPorNombre();
    if (!user) return;

    const c = user.company;

    print(`
      ${this.renderHeaderUsuario(user)}
      <h4>📞 Contacto</h4>
      <p><strong>Teléfono:</strong> ${user.phone}</p>
      <p><strong>Sitio web:</strong> ${user.website}</p>

      <h4>🏢 Compañía</h4>
      <p><strong>Nombre:</strong> ${c.name}</p>
      <p><em>"${c.catchPhrase}"</em></p>
      <p><strong>Rubro:</strong> ${c.bs}</p>
    `);
  }
  /* =================================================
    INFO SOBRE LA COMPAÑIA Y LA FRASE
  -------------------------------------------------
    compañía y catch phrase.
  ================================================= */
  async mostrarCompaniaYCatchphrasePorNombre() {
    const user = await this.obtenerUsuarioPorNombre();
    if (!user) return;

    const c = user.company;

    print(`
      ${this.renderHeaderUsuario(user)}
      <h4>🏢 ${c.name}</h4>
      <p><em>"${c.catchPhrase}"</em></p>
    `);
  }



  /* =================================================
     NOMBRES ORDENADOS
     -------------------------------------------------
     map → sort → render
     No modifica el array original.
     ================================================= */
  listarNombresOrdenados() {
    if (this.users.length === 0) {
      print('Usuarios no cargados');
      return;
    }

    const nombres = this.users
      .map(user => user.name)
      .sort();

    print(nombres.join('<br>'));
  }
}


/* =====================================================
   EVENTOS
   -----------------------------------------------------
   Se instancian DESPUÉS de init()
   para asegurar que los datos ya existen.
   ===================================================== */

const svc = new UsersService();

svc.init().then(() => {

  document.getElementById('btnNombres').onclick =
    () => svc.listarNombres();

  document.getElementById('btnBasica').onclick =
    () => svc.mostrarInfoBasicaPorNombre();

  document.getElementById('btnDireccion').onclick =
    () => svc.mostrarDireccionPorNombre();

  document.getElementById('btnAvanzada').onclick =
    () => svc.mostrarInfoAvanzadaPorNombre();

  document.getElementById('btnCompanias').onclick = () =>
   svc.mostrarCompaniaYCatchphrasePorNombre();


  document.getElementById('btnOrdenados').onclick =
    () => svc.listarNombresOrdenados();
});

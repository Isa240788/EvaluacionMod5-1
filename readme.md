# Users Filter App – Filters & Responsive Sidebar

Esta rama implementa el sistema completo de filtros y el sidebar responsive
para la aplicación de usuarios.

## ✨ Funcionalidades agregadas

- Filtro por nombre (input de texto)
- Filtro por empresa (checkbox)
- Filtro por ciudad (checkbox)
- Filtros combinables entre sí
- Botón "Limpiar filtros"
- Sidebar responsive (mobile)
- Cierre del sidebar al hacer click fuera

## 🧠 Lógica principal

La función `aplicarFiltros()`:

- Lee el estado del input y checkboxes
- Filtra el array original de usuarios
- Renderiza los resultados dinámicamente

Los filtros se activan mediante:

- `input` en el campo de búsqueda
- `change` en los contenedores de checkboxes

## 🧪 Cómo probar

1. Presionar **Cargar usuarios**
2. Usar filtros de texto, empresa y ciudad
3. Combinar filtros
4. Limpiar filtros para volver al estado inicial
5. Probar comportamiento en mobile

## 🛠️ Tecnologías

- HTML5
- CSS3 (Grid, Flexbox, Media Queries)
- JavaScript Vanilla (ES6+)
- API pública: JSONPlaceholder

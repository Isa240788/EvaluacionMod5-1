# 📘 Users Service App

Mini aplicación web desarrollada en **JavaScript Vanilla** que consume la API pública de **JSONPlaceholder** para mostrar información de usuarios de forma interactiva, ordenada y amigable.

El proyecto está enfocado en **buenas prácticas**, separación de responsabilidades y una **experiencia de usuario clara**, utilizando SweetAlert para la interacción y CSS moderno para el estilo.

---

## 🚀 Funcionalidades

* 📋 **Listar nombres de usuarios**
* 🔍 **Buscar usuario por nombre o parte del nombre**
* 📧 **Mostrar información básica** (username y email)
* 📍 **Mostrar dirección completa**
* 🏢 **Mostrar compañía y catch phrase**
* 📞 **Mostrar información avanzada** (contacto y compañía)
* 🔤 **Listar nombres ordenados alfabéticamente**

Todas las búsquedas se realizan de forma **flexible**, sin necesidad de escribir el nombre exacto.

---

## 🧠 Conceptos aplicados

* Programación orientada a objetos (clases)
* Métodos auxiliares para evitar duplicación de código
* Uso de `async / await` y `fetch`
* Manipulación del DOM
* Renderizado condicional
* Buenas prácticas de UX/UI

---

## 🛠️ Tecnologías utilizadas

* **HTML5**
* **CSS3** (Flexbox, animaciones, transiciones)
* **JavaScript ES6+**
* **SweetAlert2**
* **JSONPlaceholder API**

---

## 📂 Estructura del proyecto

```bash
📁 proyecto/
├── index.html
├── style.css
├── app.js
└── README.md
```

---

## ▶️ Uso de la aplicación

1. Abrir `index.html` en el navegador
2. Esperar la carga automática de usuarios
3. Utilizar los botones para interactuar:

   * Algunos botones solicitan un nombre mediante un modal
   * Otros muestran información general

---

## 💡 Detalles de implementación

* La carga de datos se realiza en el método `init()`
* La búsqueda de usuarios se centraliza en un método auxiliar
* El renderizado se adapta automáticamente al tipo de dato
* Los botones incluyen animaciones sutiles para mejorar la experiencia

---

## 🎨 Diseño y experiencia

* Interfaz centrada y responsiva
* Animaciones suaves al cargar y al hacer hover
* Feedback visual claro para el usuario
* Modal elegante para entradas de texto y errores

---

## 📌 Posibles mejoras

* Agregar loader mientras se cargan los datos
* Manejo de múltiples coincidencias
* Filtros avanzados
* Versión mobile-first

---

💙 *Proyecto con fines educativos.*
